// config.js - Configuração do Supabase
// Substitua pelos dados do seu projeto!
const SUPABASE_URL = 'https://kxlgzisvmtxiexwncaiq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_avmINv-ioUNCnW28x0u3jA_JenwLZxW';

// Inicializa o Supabase
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('🚀 Supabase conectado!');