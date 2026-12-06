<?php
/**
 * Config local para desarrollo (NO usar en producción).
 *
 * Copiar a: <raíz-del-proyecto>/xlerion-secrets/ai.php
 * Copiar prompt a: <raíz-del-proyecto>/xlerion-secrets/ai.php.prompt
 *   (puedes copiar docs/rag/system-prompt.txt)
 *
 * Luego:
 *   1) npm run dev:api   (levanta PHP en http://localhost:8080 con -t public)
 *   2) npm run dev       (Vite proxya /api a localhost:8080)
 *
 * Esta carpeta xlerion-secrets/ está en .gitignore.
 */
return [
    'enabled'  => true,
    'provider' => 'groq', // 'groq' o 'gateway'

    // --- Groq (sin DB local) ---
    'groq_api_key'  => 'PON_AQUI_TU_GROQ_API_KEY',
    'groq_model'    => 'openai/gpt-oss-120b',
    'groq_endpoint' => 'https://api.groq.com/openai/v1/chat/completions',
    'groq_json_mode' => true,

    // --- Modo dev: sin MySQL (omite rate-limit/auditoría) ---
    'dev_no_db' => true,
    'ip_pepper' => 'dev-local-pepper',

    // --- Solo para gateway/RAG externo ---
    'gateway' => '',
    'token'   => '',

    // --- Solo para producción con DB ---
    'db_dsn'  => '',
    'db_user' => '',
    'db_pass' => '',

    'allowed_origins' => [],
];
