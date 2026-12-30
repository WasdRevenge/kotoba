// Edge Function "account": creazione account e cambio password
import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const segreta = Deno.env.get("SUPABASE_SECRET_KEYS")
  ? JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")!)["default"]
  : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const admin = createClient(Deno.env.get("SUPABASE_URL")!, segreta, { auth: { persistSession: false } });

const VIETATE = ["negro","negra","nigger","nigga","frocio","froci","ricchione","finocchio","puttana","troia","zoccola","mignotta","bastardo","stronzo","coglione","cazzo","minchia","figa","fica","vaffanculo","culo","merda","porco","mongoloide","handicappato","ritardato","nazi","hitler","dick","pussy","cock","cunt","bitch","whore","slut","fuck","shit","faggot","asshole","retard","porn"];
// Parole innocenti che contengono una parola vietata
const AMMESSE = ["montenegro","figaro","dickens","peacock","hancock"];
// Riconosce anche trucchi come "Fr0c1o", "p.u.s.s.y" o lettere ripetute
const semplifica = (t: string) => t.toLowerCase().normalize("NFD")
  .replace(/[013457@$!]/g, (c: string) => (({"0":"o","1":"i","3":"e","4":"a","5":"s","7":"t","@":"a","$":"s","!":"i"} as Record<string,string>)[c]))
  .replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1");
function offensivo(nome: string) {
  let t = semplifica(nome);
  for (const a of AMMESSE) t = t.replaceAll(semplifica(a), " ");
  return VIETATE.some(v => t.includes(semplifica(v)));
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
};
const rispondi = (dati: unknown) => Response.json(dati, { headers: cors });
const esadecimale = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase();
const impronta = async (t: string) =>
  esadecimale(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { azione, nome, password, chiave } = await req.json();
    if (typeof nome !== "string" || !/^[a-z0-9_]{3,20}$/i.test(nome)) return rispondi({ errore: "Nome utente non valido." });
    if (typeof password !== "string" || password.length < 8) return rispondi({ errore: "Password troppo corta." });
    const id = nome.toLowerCase();

    if (azione === "crea") {
      if (offensivo(nome)) return rispondi({ errore: "Questo nome utente non è consentito." });
      const { data, error } = await admin.auth.admin.createUser({
        email: `${id}@kotoba.example.com`, password, email_confirm: true, user_metadata: { nome },
      });
      if (error) {
        console.error(error);
        return rispondi({ errore: error.code === "email_exists" ? "Nome utente già in uso." : "Account non creato. Riprova." });
      }
      const nuova = esadecimale(crypto.getRandomValues(new Uint8Array(12))).match(/.{6}/g)!.join("-");
      const salvata = await admin.from("accounts").insert({ nome: id, user_id: data.user.id, chiave_hash: await impronta(nuova) });
      if (salvata.error) {
        console.error(salvata.error);
        await admin.auth.admin.deleteUser(data.user.id);
        return rispondi({ errore: "Account non creato. Riprova." });
      }
      return rispondi({ chiave: nuova });
    }

    if (azione === "recupera") {
      const { data } = await admin.from("accounts").select("user_id, chiave_hash").eq("nome", id).maybeSingle();
      if (!data || data.chiave_hash !== await impronta(String(chiave).toUpperCase()))
        return rispondi({ errore: "Nome utente o chiave non corretti." });
      const { error } = await admin.auth.admin.updateUserById(data.user_id, { password });
      return rispondi(error ? { errore: "Password non modificata. Riprova." } : {});
    }
    return rispondi({ errore: "Richiesta non valida." });
  } catch (e) {
    console.error(e);
    return rispondi({ errore: "Errore del server." });
  }
});
