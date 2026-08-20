// Importa contactos del CSV a Firestore
// Ejecutar: node scripts/importar-contactos.mjs
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Inicializar Firebase Admin (usar credentials default o service account)
try {
  initializeApp();
} catch {
  console.log('Firebase ya inicializado');
}

const db = getFirestore();

function parseCSV(text) {
  const lines = text.split('\n').filter(l => l.trim());
  const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
  const rows = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = [];
    let current = '';
    let inQuotes = false;
    
    for (const char of lines[i]) {
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    
    if (values.length >= 3) {
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = values[idx] || '';
      });
      rows.push(row);
    }
  }
  return rows;
}

async function importar() {
  const csvPath = join(__dirname, '..', 'Contactos_Organizados - Empresas con Contacto.csv');
  const csv = readFileSync(csvPath, 'utf8');
  const contactos = parseCSV(csv);
  
  console.log(`Encontrados ${contactos.length} contactos`);
  
  let importados = 0;
  let errores = 0;
  
  for (const c of contactos) {
    const nombre = c['Nombre'] || '';
    const whatsapp = c['WhatsApp'] || '';
    const email = c['Email'] || '';
    const telefono = c['Teléfono principal'] || '';
    const tipo = c['Tipo'] || '';
    const fuente = c['Fuente'] || '';
    
    if (!nombre) continue;
    
    try {
      await db.collection('crm_contacts').add({
        nombre,
        whatsapp,
        email,
        telefono,
        tipo,
        fuente,
        estado: 'nuevo', // nuevo, contactado, interesado, convertido, descartado
        notas: '',
        ultimoContacto: null,
        creadoEn: new Date(),
        actualizadoEn: new Date(),
      });
      importados++;
    } catch (err) {
      console.error(`Error importando ${nombre}:`, err.message);
      errores++;
    }
  }
  
  console.log(`\nImportados: ${importados}`);
  console.log(`Errores: ${errores}`);
}

importar().catch(console.error);
