# Asistente Xlerion (RAG) — despliegue y desarrollo local

Arquitectura: widget estático + proxy PHP ligero; la generación vive en un proveedor externo.
El "RAG local" (fuente de verdad) vive en este repo como corpus y se compila al system prompt.

```
widget-xlerion.js → POST /api/chat-proxy.php → chat-proxy.php → Groq (modo prompt) o Gateway (RAG vectorial)
                                                  ↘ MariaDB (hashes de auditoría, solo prod)
```

## Fuente de conocimiento local (RAG alimenta al chatbot)
- Corpus editable: `docs/rag/knowledge/*.md`
- Generar prompt: `npm run rag:prompt` (genera `docs/rag/system-prompt.txt`)
- El prompt generado es el que el proxy envía como contexto al modelo (modo `groq`).

Flujo recomendado cuando cambia contenido del sitio:
1. Edita/añade archivos en `docs/rag/knowledge/`.
2. Ejecuta `npm run rag:prompt`.
3. Despliega el nuevo `system-prompt.txt` como `ai.php.prompt` en el servidor (o en `xlerion-secrets/` local).

## Archivos clave
| Archivo | Uso |
|---|---|
| `public/js/widget-xlerion.js` | Widget del chat (se inyecta en `index.html`) |
| `public/api/chat-proxy.php` | Proxy PHP (validación, rate-limit, auditoría, llamada a proveedor) |
| `docs/rag/chat-schema.sql` | Tablas MariaDB (prod) |
| `docs/rag/ai.php.example` | Plantilla config producción |
| `docs/rag/ai.local.example.php` | Plantilla config local (dev) |
| `docs/rag/system-prompt.txt` | Prompt/base de conocimiento (generado) |
| `docs/rag/knowledge/*.md` | Corpus local (fuente de verdad) |
| `scripts/build-rag-prompt.cjs` | Compila corpus → prompt |

## Desarrollo local (para que el chatbot funcione en tu máquina)
Requisitos: PHP 8+ con `curl`, `mbstring`, `openssl`; una API key de Groq.

1. Crear carpeta de secretos local (ignorada por git): `xlerion-secrets/` en la raíz del proyecto.
2. Copiar config: `docs/rag/ai.local.example.php` → `xlerion-secrets/ai.php` y poner tu `groq_api_key`.
3. Copiar prompt: `docs/rag/system-prompt.txt` → `xlerion-secrets/ai.php.prompt`.
4. Terminal A: `npm run dev:api` (PHP en http://localhost:8080, sirve `public/`).
5. Terminal B: `npm run dev` (Vite en http://localhost:5173, proxya `/api` a :8080).
6. Abrir el sitio y probar el widget.

Notas:
- Modo local usa `dev_no_db => true`: omite MySQL/rate-limit/auditoría (solo dev).
- En producción **no** usar `dev_no_db`.

## Producción (cPanel / hosting compartido)
1. **DB:** crear base MariaDB y ejecutar `docs/rag/chat-schema.sql`.
2. **Secretos (fuera de public_html):**
   - `/home/USUARIO/xlerion-secrets/ai.php` (desde `docs/rag/ai.php.example`)
   - `/home/USUARIO/xlerion-secrets/ai.php.prompt` (copiar `docs/rag/system-prompt.txt`)
   - `chmod 600`
3. **Config:** `enabled => true`, `provider => 'groq'`, clave Groq real, credenciales DB, `ip_pepper` aleatorio.
4. **Build/subida:** `npm run build` y subir `dist/`.
5. **Verificar:** `GET /api/chat-proxy.php?health=1` debe responder `{"enabled":true}`.

## Modos de proveedor
- **`groq`** (recomendado para arrancar): prompt + base de conocimiento local. Sin vector DB. Sin citas por documento.
- **`gateway`** (RAG completo): endpoint externo con embeddings/retrieval/citas. Requiere servicio aparte.

## Contrato del gateway (modo RAG completo)
POST JSON `{ "messages": [ { "role": "system|user|assistant", "content": "..." } ] }`
Respuesta: `{ "answer": "...", "confidence": 0.0-1.0, "sources": [{"title":"...","url":"https://..."}], "refused": false }`
- Solo fuentes permitidas: `xlerion.com.co` y `mintic.gov.co`.
- El proxy rechaza `confidence < 0.75` y aplica guardrail MinTIC.

## Cumplimiento
- Ley 1581 de 2012 / Decreto 1377 de 2013: consentimiento previo, sin guardar texto de conversación, solo hashes técnicos en auditoría.
- MinTIC: lenguaje factual únicamente (sin "ganadora/premiada/seleccionada/beneficiaria/avalada/certificada").
