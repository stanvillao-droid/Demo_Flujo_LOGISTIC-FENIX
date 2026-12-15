/* ============================================================
            FENIX - LOGISTIC  ·  DEMO   
   ============================================================ */

const STORAGE_KEY = 'fenix_demo_db_v1';
const SESSION_KEY = 'fenix_demo_session_v1';
const LIMITE_MERMA_PCT = 5;

// =============== SEED DATA ===============
const SEED = {
  sucursales: [
    { id: 1,  nombre: 'Local Centro', ciudad: 'Guayaquil', direccion: 'Victor Manuel Rendon 723 y Padre Solano', activo: true },
    { id: 2,  nombre: 'Local Norte',  ciudad: 'Guayaquil', direccion: 'Mucho Lote av. primera 456 y Calle cuarta.', activo: true },
    { id: 3,  nombre: 'Local Este',   ciudad: 'Guayaquil', direccion: 'Casuarina 789 y Av. Primera', activo: true },
    { id: 15, nombre: 'Local Oeste',  ciudad: 'Guayaquil', direccion: 'Colinas de la florida MZ. 1199 V. 22A', activo: true },
  ],
  categorias: [
    { id: 1, nombre: 'Cervezas',                 descripcion: 'Cervezas nacionales e importadas', activo: true },
    { id: 2, nombre: 'Licores y Destilados',     descripcion: 'Ron, aguardiente, whisky, vodka, tequila', activo: true },
    { id: 3, nombre: 'Vinos y Espumantes',       descripcion: 'Vinos tintos, blancos y espumantes', activo: true },
    { id: 4, nombre: 'Bebidas Gaseosas',         descripcion: 'Colas, sodas y bebidas carbonatadas', activo: true },
    { id: 5, nombre: 'Aguas e Hidratantes',      descripcion: 'Agua mineral e hidratantes deportivos', activo: true },
    { id: 6, nombre: 'Jugos y Nectares',         descripcion: 'Jugos naturales y nectares', activo: true },
    { id: 7, nombre: 'Bebidas Energizantes',     descripcion: 'Energizantes con cafeina', activo: true },
    { id: 8, nombre: 'Bebidas Tradicionales',    descripcion: 'Pony Malta y bebidas tradicionales', activo: true },
  ],
  proveedores: [
    { id: 1,  nombre: 'Cerveceria Nacional S.A.',           ruc: '0990000001001', telefono: '043700000', email: 'ventas@cervecerianacional.com.ec', direccion: 'Av. Pedro Menendez Gilbert, Guayaquil', activo: true },
    { id: 2,  nombre: 'Ambev Ecuador',                      ruc: '0990000002001', telefono: '043700001', email: 'ventas@ambev.com.ec', direccion: 'Via a Daule, Guayaquil', activo: true },
    { id: 3,  nombre: 'Arca Continental Ecuador',           ruc: '0990000003001', telefono: '022500000', email: 'ventas@arcacontal.com.ec', direccion: 'Av. 10 de Agosto, Quito', activo: true },
    { id: 4,  nombre: 'Tesalia CBC',                        ruc: '1790000004001', telefono: '022400000', email: 'ventas@tesalia.com.ec', direccion: 'Av. Simon Bolivar, Quito', activo: true },
    { id: 5,  nombre: 'Pernod Ricard Ecuador',              ruc: '1790000005001', telefono: '022300000', email: 'ventas@pernodricard.com.ec', direccion: 'Av. Republica, Quito', activo: true },
    { id: 6,  nombre: 'Diageo Ecuador',                     ruc: '1790000006001', telefono: '022200000', email: 'ventas@diageo.com.ec', direccion: 'Av. 6 de Diciembre, Quito', activo: true },
    { id: 7,  nombre: 'Corporacion Azende',                 ruc: '0190000007001', telefono: '074100000', email: 'ventas@azende.com.ec', direccion: 'Av. Ordonez Lasso, Cuenca', activo: true },
    { id: 8,  nombre: 'Industrias Licoreras Asociadas',     ruc: '0190000008001', telefono: '074100001', email: 'ventas@ila.com.ec', direccion: 'Parque Industrial, Cuenca', activo: true },
    { id: 9,  nombre: 'Distribuidora Fenix S.A.',           ruc: '0990000009001', telefono: '045000000', email: 'ventas@fenixshop.com.ec', direccion: 'Guayaquil, Guayas', activo: true },
    { id: 10, nombre: 'Dinadec - Heineken Ecuador',         ruc: '0990000010001', telefono: '043700002', email: 'ventas@dinadec.com.ec', direccion: 'Guayaquil, Guayas', activo: true },
  ],
  
  usuarios: [
    { id: 1, username: 'stan_villao',      nombre_completo: 'Gabriel Villao',                  sucursal_id: 1,  es_admin: true,  activo: true },
    { id: 2, username: 'victor_silva',     nombre_completo: 'Victor Silva',                    sucursal_id: 2,  es_admin: false, activo: true },
    { id: 3, username: 'jandry_victores',  nombre_completo: 'Jandry Victores',                 sucursal_id: 3,  es_admin: false, activo: true },
    { id: 6, username: 'dereck_villao',    nombre_completo: 'Logan Villao',                    sucursal_id: 15, es_admin: false, activo: true },
  ],
  productos: [
    { id: 1,  nombre: 'Pilsener Clasica 330ml Lata',  codigo_barras: '7861000100011', precio: 1.25, stock: 480, fecha_caducidad: '2027-06-30', proveedor_id: 1,  categoria_id: 1, sucursal_id: 1, tipo_empaque: 'Lata',            unidades_por_empaque: 1,  activo: true },
    { id: 2,  nombre: 'Pilsener Light 330ml',         codigo_barras: '7861000100028', precio: 1.25, stock: 360, fecha_caducidad: '2027-06-30', proveedor_id: 1,  categoria_id: 1, sucursal_id: 2, tipo_empaque: 'Lata',            unidades_por_empaque: 1,  activo: true },
    { id: 3,  nombre: 'Club Premium 330ml',           codigo_barras: '7861000100035', precio: 1.50, stock: 240, fecha_caducidad: '2027-05-31', proveedor_id: 1,  categoria_id: 1, sucursal_id: 1, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 4,  nombre: 'Corona Extra 355ml',           codigo_barras: '7861000100042', precio: 2.50, stock: 192, fecha_caducidad: '2027-07-31', proveedor_id: 1,  categoria_id: 1, sucursal_id: 1, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 5,  nombre: 'Heineken 330ml',               codigo_barras: '7861000100059', precio: 2.20, stock: 180, fecha_caducidad: '2027-07-31', proveedor_id: 10, categoria_id: 1, sucursal_id: 2, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 6,  nombre: 'Budweiser 355ml',              codigo_barras: '7861000100066', precio: 2.00, stock: 180, fecha_caducidad: '2027-06-30', proveedor_id: 2,  categoria_id: 1, sucursal_id: 1, tipo_empaque: 'Lata',            unidades_por_empaque: 1,  activo: true },
    { id: 7,  nombre: 'Brahma Chopp 330ml',           codigo_barras: '7861000100073', precio: 1.10, stock: 299, fecha_caducidad: '2027-06-30', proveedor_id: 2,  categoria_id: 1, sucursal_id: 3, tipo_empaque: 'Lata',            unidades_por_empaque: 1,  activo: true },
    { id: 8,  nombre: 'Stella Artois 330ml',          codigo_barras: '7861000100080', precio: 2.40, stock: 120, fecha_caducidad: '2027-08-31', proveedor_id: 1,  categoria_id: 1, sucursal_id: 1, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 9,  nombre: 'Pony Malta 330ml',             codigo_barras: '7861000100097', precio: 1.00, stock: 240, fecha_caducidad: '2027-04-30', proveedor_id: 2,  categoria_id: 8, sucursal_id: 1, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 12, nombre: 'Zhumir Aguardiente 750ml',     codigo_barras: '7861000200032', precio: 9.80, stock: 72,  fecha_caducidad: '2029-12-31', proveedor_id: 7,  categoria_id: 2, sucursal_id: 3, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 13, nombre: 'Johnnie Walker Red 750ml',     codigo_barras: '7861000200049', precio: 28.50, stock: 36, fecha_caducidad: '2030-12-31', proveedor_id: 6,  categoria_id: 2, sucursal_id: 1, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 20, nombre: 'Vino Concha y Toro 750ml',     codigo_barras: '7861000300015', precio: 9.50, stock: 48,  fecha_caducidad: '2028-12-31', proveedor_id: 7,  categoria_id: 3, sucursal_id: 1, tipo_empaque: 'Botella Vidrio',  unidades_por_empaque: 1,  activo: true },
    { id: 24, nombre: 'Coca-Cola Original 500ml',     codigo_barras: '7861000400012', precio: 0.90, stock: 600, fecha_caducidad: '2027-03-31', proveedor_id: 3,  categoria_id: 4, sucursal_id: 1, tipo_empaque: 'Botella Plastico', unidades_por_empaque: 1,  activo: true },
    { id: 25, nombre: 'Coca-Cola Zero 500ml',         codigo_barras: '7861000400029', precio: 0.90, stock: 530, fecha_caducidad: '2027-03-31', proveedor_id: 3,  categoria_id: 4, sucursal_id: 2, tipo_empaque: 'Botella Plastico', unidades_por_empaque: 1,  activo: true },
    { id: 28, nombre: 'Pepsi Cola 500ml',             codigo_barras: '7861000400050', precio: 0.85, stock: 360, fecha_caducidad: '2027-02-28', proveedor_id: 4,  categoria_id: 4, sucursal_id: 3, tipo_empaque: 'Botella Plastico', unidades_por_empaque: 1,  activo: true },
    { id: 32, nombre: 'Tesalia Agua Sin Gas 500ml',   codigo_barras: '7861000500026', precio: 0.60, stock: 696, fecha_caducidad: '2027-12-31', proveedor_id: 4,  categoria_id: 5, sucursal_id: 1, tipo_empaque: 'Botella Plastico', unidades_por_empaque: 1,  activo: true },
    { id: 35, nombre: 'Jugo Del Valle Naranja 500ml', codigo_barras: '7861000500057', precio: 1.10, stock: 200, fecha_caducidad: '2027-02-28', proveedor_id: 3,  categoria_id: 6, sucursal_id: 1, tipo_empaque: 'Tetra Pak',       unidades_por_empaque: 1,  activo: true },
    { id: 38, nombre: 'Red Bull 250ml',               codigo_barras: '7861000600023', precio: 2.80, stock: 96,  fecha_caducidad: '2027-09-30', proveedor_id: 9,  categoria_id: 7, sucursal_id: 1, tipo_empaque: 'Lata',            unidades_por_empaque: 1,  activo: true },
    { id: 40, nombre: 'Club Platino 330ml',           codigo_barras: '5643217866453', precio: 2.00, stock: 100, fecha_caducidad: '2030-12-15', proveedor_id: 1,  categoria_id: 1, sucursal_id: 1, tipo_empaque: 'Paquete',         unidades_por_empaque: 6,  activo: true },
    { id: 41, nombre: 'Coca-Cola lata 330ml',         codigo_barras: '5624715936724', precio: 1.25, stock: 98,  fecha_caducidad: '2030-01-05', proveedor_id: 3,  categoria_id: 4, sucursal_id: 1, tipo_empaque: 'Paquete',         unidades_por_empaque: 12, activo: true },
  ],
  despachos: [
    { id: 16, proveedor_id: 3,  sucursal_id: 2, fecha_creacion: '2026-11-24T20:32:49', fecha_recibido: '2026-11-24', estado: 'RECIBIDO',  notas: '',                                  usuario_creacion_id: 1 },
    { id: 17, proveedor_id: 2,  sucursal_id: 2, fecha_creacion: '2026-11-24T21:41:32', fecha_recibido: '2026-11-25', estado: 'RECIBIDO',  notas: '',                                  usuario_creacion_id: 1 },
    { id: 18, proveedor_id: 10, sucursal_id: 3, fecha_creacion: '2026-12-08T15:42:11', fecha_recibido: null,          estado: 'CANCELADO', notas: 'Movimiento interno del inventario.', usuario_creacion_id: null },
    { id: 19, proveedor_id: 2,  sucursal_id: 3, fecha_creacion: '2026-12-08T19:23:51', fecha_recibido: null,          estado: 'PENDIENTE', notas: '',                                  usuario_creacion_id: null },
    { id: 20, proveedor_id: 4,  sucursal_id: 2, fecha_creacion: '2026-12-08T23:01:23', fecha_recibido: '2026-12-08', estado: 'RECIBIDO',  notas: '',                                  usuario_creacion_id: null },
    { id: 21, proveedor_id: 3,  sucursal_id: 2, fecha_creacion: '2026-12-10T12:55:00', fecha_recibido: null,          estado: 'PENDIENTE', notas: '',                                  usuario_creacion_id: 1 },
  ],
  despacho_detalle: [
    { id: 17, despacho_id: 16, producto_id: 25, cantidad: 50,  precio_unitario: 0.90 },
    { id: 18, despacho_id: 17, producto_id: 6,  cantidad: 30,  precio_unitario: 2.00 },
    { id: 19, despacho_id: 18, producto_id: 12, cantidad: 100, precio_unitario: 9.80 },
    { id: 20, despacho_id: 18, producto_id: 5,  cantidad: 60,  precio_unitario: 2.20 },
    { id: 21, despacho_id: 19, producto_id: 7,  cantidad: 20,  precio_unitario: 1.10 },
    { id: 22, despacho_id: 20, producto_id: 32, cantidad: 100, precio_unitario: 0.60 },
    { id: 24, despacho_id: 21, producto_id: 41, cantidad: 100, precio_unitario: 1.25 },
  ],
  movimientos: [
    { id: 1, producto_id: 40, usuario_id: 1, tipo_movimiento: 'ENTRADA', cantidad: 100, saldo_actual: 100, motivo: 'CREACIÓN DE PRODUCTO / STOCK INICIAL', fecha_movimiento: '2026-11-25T01:11:49' },
    { id: 2, producto_id: 6,  usuario_id: 1, tipo_movimiento: 'ENTRADA', cantidad: 30,  saldo_actual: 180, motivo: 'RECEPCIÓN DESPACHO #17',                fecha_movimiento: '2026-11-25T01:56:10' },
    { id: 3, producto_id: 7,  usuario_id: 3, tipo_movimiento: 'SALIDA',  cantidad: 1,   saldo_actual: 299, motivo: 'MERMA #6 - TRANSPORTE',                  fecha_movimiento: '2026-12-08T22:26:01' },
    { id: 4, producto_id: 32, usuario_id: 1, tipo_movimiento: 'ENTRADA', cantidad: 100, saldo_actual: 700, motivo: 'RECEPCIÓN DESPACHO #20',                 fecha_movimiento: '2026-12-08T23:01:53' },
    { id: 5, producto_id: 32, usuario_id: 2, tipo_movimiento: 'SALIDA',  cantidad: 4,   saldo_actual: 696, motivo: 'MERMA #9 - MANIPULACION',                fecha_movimiento: '2026-12-08T23:07:40' },
    { id: 6, producto_id: 41, usuario_id: 1, tipo_movimiento: 'ENTRADA', cantidad: 100, saldo_actual: 100, motivo: 'CREACIÓN DE PRODUCTO / STOCK INICIAL', fecha_movimiento: '2026-12-10T11:57:24' },
    { id: 7, producto_id: 41, usuario_id: 2, tipo_movimiento: 'SALIDA',  cantidad: 2,   saldo_actual: 98,  motivo: 'MERMA #10 - TRANSPORTE',                 fecha_movimiento: '2026-12-10T13:19:38' },
  ],
  mermas: [
    { id: 6,  producto_id: 7,  sucursal_id: 3, usuario_id: 3, despacho_id: 19, cantidad: 1, cantidad_empaques: 1, tipo_empaque: 'Unidad',  unidades_por_empaque: 1,  motivo_tipo: 'TRANSPORTE',   motivo_detalle: 'Dentro del porcentaje permitido.', fecha_merma: '2026-12-08T22:26:01', activo: true },
    { id: 9,  producto_id: 32, sucursal_id: 2, usuario_id: 2, despacho_id: 20, cantidad: 4, cantidad_empaques: 4, tipo_empaque: 'Botella', unidades_por_empaque: 1,  motivo_tipo: 'MANIPULACION', motivo_detalle: 'Botellas rotas',                    fecha_merma: '2026-12-08T23:07:40', activo: true },
    { id: 10, producto_id: 41, sucursal_id: 2, usuario_id: 2, despacho_id: 21, cantidad: 2, cantidad_empaques: 2, tipo_empaque: 'Unidad',  unidades_por_empaque: 12, motivo_tipo: 'TRANSPORTE',   motivo_detalle: 'Latas aplastadas.',                 fecha_merma: '2026-12-10T13:19:38', activo: true },
  ],
  nextIds: {
    categoria: 9, proveedor: 11, sucursal: 16, usuario: 7,
    producto: 42, despacho: 22, despacho_detalle: 25,
    movimiento: 8, merma: 11,
  }
};

// =============== ESTADO GLOBAL ===============
let db = null;
let session = null;
let view = 'dashboard';

// =============== PERSISTENCIA ===============
function loadDB() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try { db = JSON.parse(raw); return; } catch (e) { /* re-seed */ }
  }
  db = JSON.parse(JSON.stringify(SEED));
  saveDB();
}
function saveDB() { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); }
function resetDemo() {
  if (!confirm('¿Reiniciar la demo? Se perderán todos los cambios.')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(SESSION_KEY);
  location.reload();
}
function loadSession() {
  try { session = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { session = null; }
}
function saveSession() { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); }

// =============== HELPERS ===============
const $ = (sel) => document.querySelector(sel);
const fmtMoney = (n) => '$' + Number(n || 0).toFixed(2);
const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('es-EC') : '—';
const fmtDateTime = (iso) => iso ? new Date(iso).toLocaleString('es-EC') : '—';
const todayISO = () => new Date().toISOString().slice(0, 10);
const findById = (arr, id) => arr.find(x => x.id === Number(id));
const sucName  = (id) => (findById(db.sucursales, id)  || {}).nombre || '—';
const catName  = (id) => (findById(db.categorias, id)  || {}).nombre || '—';
const provName = (id) => (findById(db.proveedores, id) || {}).nombre || '—';
const userName = (id) => (findById(db.usuarios, id)    || {}).nombre_completo || 'Sistema';
const prodName = (id) => (findById(db.productos, id)   || {}).nombre || '—';

function toast(msg, type = 'success') {
  const colors = { success: 'bg-success', danger: 'bg-danger', warning: 'bg-warning text-dark', info: 'bg-info text-dark' };
  const el = document.createElement('div');
  el.className = `toast show align-items-center text-white ${colors[type] || 'bg-success'} border-0 mb-2`;
  el.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div></div>`;
  $('#toast-root').appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// =============== SESSION / AUTH ===============
function login(userId) {
  const u = findById(db.usuarios, userId);
  if (!u) return;
  const payload = btoa(JSON.stringify({ sub: u.id, username: u.username, es_admin: u.es_admin, iat: Date.now() }));
  const fakeToken = `eyJhbGciOiJIUzI1NiJ9.${payload}.demo-signature`;
  session = { usuario: u, token: fakeToken };
  saveSession();
  view = 'dashboard';
  render();
}
function logout() {
  session = null;
  localStorage.removeItem(SESSION_KEY);
  view = 'dashboard';
  render();
}

// =============== KARDEX ===============
function registrarMovimiento(productoId, tipo, cantidad, motivo) {
  const prod = findById(db.productos, productoId);
  if (!prod) return { ok: false, error: 'Producto no encontrado' };
  if (tipo === 'SALIDA' && prod.stock < cantidad) {
    return { ok: false, error: `Stock insuficiente. Disponible: ${prod.stock}` };
  }
  prod.stock += (tipo === 'ENTRADA' ? cantidad : -cantidad);
  const mov = {
    id: db.nextIds.movimiento++,
    producto_id: productoId,
    usuario_id: session.usuario.id,
    tipo_movimiento: tipo,
    cantidad,
    saldo_actual: prod.stock,
    motivo,
    fecha_movimiento: new Date().toISOString(),
  };
  db.movimientos.push(mov);
  saveDB();
  return { ok: true, saldo: prod.stock, movimiento: mov };
}

// =============== RENDER PRINCIPAL ===============
function render() {
  const app = $('#app');
  if (!session) {
    app.innerHTML = renderLoginScreen();
    return;
  }
  app.innerHTML = renderNavbar() + `<div class="container-fluid py-3">${renderCurrentView()}</div>`;

  // ✅ NUEVO: reinicializar los dropdowns de Bootstrap después de cada render
  setTimeout(() => {
    if (window.bootstrap && window.bootstrap.Dropdown) {
      document.querySelectorAll('[data-bs-toggle="dropdown"]').forEach(el => {
        window.bootstrap.Dropdown.getOrCreateInstance(el);
      });
    }
  }, 10);
}

// =============== LOGIN ===============
function renderLoginScreen() {
  return `
    <div class="login-bg d-flex align-items-center justify-content-center">
      <div class="card shadow-lg tarjeta-login">
        <div class="card-header theme-red text-center py-3">
          <h4 class="mb-0"><i class="bi bi-truck"></i> FENIX - LOGISTIC</h4>
        </div>
        <div class="card-body p-4">
          <h5 class="text-center mb-4">Iniciar Sesión</h5>
          <p class="text-muted small text-center">Selecciona un usuario de prueba</p>
          <div class="d-grid gap-2">
            ${db.usuarios.filter(u => u.activo).map(u => `
              <button class="btn ${u.es_admin ? 'theme-red-btn' : 'btn-outline-secondary'} text-start" onclick="login(${u.id})">
                <div class="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>${u.nombre_completo}</strong><br>
                    <small class="opacity-75">${u.username} · ${u.es_admin ? 'Administrador' : sucName(u.sucursal_id)}</small>
                  </div>
                  <i class="bi bi-box-arrow-in-right fs-5"></i>
                </div>
              </button>
            `).join('')}
          </div>
          <div class="alert alert-info mt-3 mb-0 small">
            <strong>🔐 Roles:</strong> Administrador ve todo · Vendedor solo su sucursal.
          </div>
        </div>
        <div class="card-footer text-center small text-muted">© 2026 STAN-SOLUTIONS · Demo</div>
      </div>
    </div>
  `;
}

// =============== NAVBAR ===============
function renderNavbar() {
  const u = session.usuario;
  const links = [
    { key: 'dashboard',  label: 'Panel',       icon: 'shop' },
    { key: 'productos',  label: 'Productos',   icon: 'box' },
    { key: 'categorias', label: 'Categorías',  icon: 'tags' },
  ];
  if (u.es_admin) {
    links.push({ key: 'sucursales',  label: 'Locales',     icon: 'shop-window' });
    links.push({ key: 'despachos',   label: 'Despachos',   icon: 'truck' });
    links.push({ key: 'proveedores', label: 'Proveedores', icon: 'person-badge' });
    links.push({ key: 'usuarios',    label: 'Usuarios',    icon: 'people' });
    links.push({ key: 'mermas',      label: 'Mermas',      icon: 'exclamation-triangle' });
  } else {
    links.push({ key: 'mermas',      label: 'Mermas',      icon: 'exclamation-triangle' });
  }

  return `
    <nav class="navbar navbar-expand-lg navbar-logistic shadow-sm">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" href="#" onclick="nav('dashboard');return false">
          <i class="bi bi-shop"></i> PANEL PRINCIPAL
        </a>
        <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navMain">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMain">
          <ul class="navbar-nav me-auto">
            ${links.map(l => `
              <li class="nav-item">
                <a class="nav-link ${view === l.key ? 'active' : ''}" href="#" onclick="nav('${l.key}');return false">
                  <i class="bi bi-${l.icon}"></i> ${l.label}
                </a>
              </li>
            `).join('')}
          </ul>
          <div class="dropdown">
            <button class="btn btn-outline-light dropdown-toggle" data-bs-toggle="dropdown">
              <i class="bi bi-person-circle"></i> ${u.username}
              ${u.sucursal_id ? `<span class="badge bg-light text-dark ms-1">${sucName(u.sucursal_id)}</span>` : ''}
            </button>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><span class="dropdown-item-text small text-muted">Conectado como<br><strong>${u.nombre_completo}</strong></span></li>
              <li><hr class="dropdown-divider"></li>
              <li><button class="dropdown-item text-warning" onclick="resetDemo()"><i class="bi bi-arrow-counterclockwise"></i> Reiniciar demo</button></li>
              <li><button class="dropdown-item text-danger" onclick="logout()"><i class="bi bi-box-arrow-right"></i> Cerrar sesión</button></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  `;
}

function nav(v) {
  view = v;
  render();
  setTimeout(() => {
    if (window.bootstrap && window.bootstrap.Dropdown) {
      document.querySelectorAll('[data-bs-toggle="dropdown"]').forEach(el => {
        window.bootstrap.Dropdown.getOrCreateInstance(el);
      });
    }
  }, 50);
}

// =============== FILTROS POR ROL ===============
function productosVisibles() {
  const u = session.usuario;
  let list = db.productos.filter(p => p.activo);
  if (!u.es_admin && u.sucursal_id) list = list.filter(p => p.sucursal_id === u.sucursal_id);
  return list;
}
function despachosVisibles() {
  const u = session.usuario;
  let list = [...db.despachos];
  if (!u.es_admin && u.sucursal_id) list = list.filter(d => d.sucursal_id === u.sucursal_id);
  return list.sort((a, b) => new Date(b.fecha_creacion) - new Date(a.fecha_creacion));
}
function mermasVisibles() {
  const u = session.usuario;
  let list = db.mermas.filter(m => m.activo);
  if (!u.es_admin && u.sucursal_id) list = list.filter(m => m.sucursal_id === u.sucursal_id);
  return list.sort((a, b) => new Date(b.fecha_merma) - new Date(a.fecha_merma));
}

// =============== ROUTER DE VISTAS ===============
function renderCurrentView() {
  switch (view) {
    case 'dashboard':   return renderDashboard();
    case 'productos':   return renderProductos();
    case 'categorias':  return renderCategorias();
    case 'sucursales':  return renderSucursales();
    case 'proveedores': return renderProveedores();
    case 'despachos':   return renderDespachos();
    case 'mermas':      return renderMermas();
    case 'usuarios':    return renderUsuarios();
    default:            return renderDashboard();
  }
}

// =============== DASHBOARD ===============
function renderDashboard() {
  const u = session.usuario;
  const movsHoy = db.movimientos.filter(m => m.fecha_movimiento.startsWith(todayISO())).length;

  const modulos = [
    { key: 'productos',  label: 'Productos',  sub: 'Ver inventario',     icon: 'box' },
    { key: 'categorias', label: 'Categorías', sub: 'Organizar',          icon: 'tags' },
  ];
  if (u.es_admin) {
    modulos.push({ key: 'despachos', label: 'Despachos', sub: 'Gestionar envíos', icon: 'truck' });
    modulos.push({ key: 'usuarios',  label: 'Usuarios',  sub: 'Administrar',      icon: 'people' });
  }
  modulos.push({ key: 'mermas', label: 'Mermas', sub: 'Registrar pérdidas', icon: 'exclamation-triangle' });

  return `
    <h5 class="mb-3">Módulos del sistema</h5>
    <div class="row g-3 mb-4">
      ${modulos.map(m => `
        <div class="col-6 col-md-4 col-lg">
          <button class="tarjeta-modulo w-100" onclick="nav('${m.key}')">
            <i class="bi bi-${m.icon}"></i>
            <h6>${m.label}</h6>
            <small class="text-muted">${m.sub}</small>
          </button>
        </div>
      `).join('')}
    </div>

    <div class="card shadow-sm mb-4">
      <div class="card-header theme-red">
        <h5 class="mb-0"><i class="bi bi-lightning-charge"></i> Actividad del sistema</h5>
      </div>
      <div class="card-body">
        <div class="row g-3 text-center">
          <div class="col-md-3">
            <div class="border rounded p-3">
              <div class="fs-4 fw-bold text-primary">${db.sucursales.length}</div>
              <small>Sucursales</small>
            </div>
          </div>
          <div class="col-md-3">
            <div class="border rounded p-3">
              <div class="fs-4 fw-bold text-success">${db.categorias.length}</div>
              <small>Categorías</small>
            </div>
          </div>
          <div class="col-md-3">
            <div class="border rounded p-3">
              <div class="fs-4 fw-bold text-warning">${db.proveedores.length}</div>
              <small>Proveedores</small>
            </div>
          </div>
          <div class="col-md-3">
            <div class="border rounded p-3">
              <div class="fs-4 fw-bold text-danger">${movsHoy}</div>
              <small>Movimientos hoy</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =============== PRODUCTOS ===============
function renderProductos() {
  const u = session.usuario;
  const list = productosVisibles();

  return `
    <div class="card shadow-lg">
      <div class="card-header theme-red d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-box-seam"></i> Inventario de Productos</h4>
        <button class="btn btn-light" onclick="openProductoForm()">
          <i class="bi bi-plus-circle"></i> Nuevo Producto
        </button>
      </div>
      <div class="card-body">
        <div class="alert alert-light border small mb-3">
          <i class="bi bi-info-circle"></i>
          ${u.es_admin ? 'Viendo todas las sucursales' : `Viendo tu sucursal: <b>${sucName(u.sucursal_id)}</b>`}
          · Stock inmutable: se modifica solo vía Kardex
        </div>
        <div class="table-responsive">
          <table class="table table-hover align-middle">
            <thead class="table-light">
              <tr>
                <th>Código</th><th>Nombre</th><th>Precio</th><th>Stock</th>
                <th>Caducidad</th><th>Proveedor</th><th>Categoría</th><th>Sucursal</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `<tr><td colspan="9" class="text-center text-muted py-4">Sin productos</td></tr>` :
                list.map(p => {
                  const hoy = new Date(); hoy.setHours(0,0,0,0);
                  const vencido = p.fecha_caducidad && new Date(p.fecha_caducidad) < hoy;
                  const stockBajo = p.stock <= 10;
                  const clase = vencido ? 'fila-vencida' : (stockBajo ? 'fila-stock-bajo' : '');
                  return `
                    <tr class="${clase}">
                      <td><code>${p.codigo_barras}</code></td>
                      <td><strong>${p.nombre}</strong></td>
                      <td>${fmtMoney(p.precio)}</td>
                      <td><span class="badge ${stockBajo ? 'bg-danger' : 'bg-success'}">${p.stock}</span> <small class="text-muted">(${p.tipo_empaque})</small></td>
                      <td>${fmtDate(p.fecha_caducidad)} ${vencido ? '<span class="badge bg-danger ms-1">Vencido</span>' : ''}</td>
                      <td>${provName(p.proveedor_id)}</td>
                      <td>${catName(p.categoria_id)}</td>
                      <td>${sucName(p.sucursal_id)}</td>
                      <td>
                        <div class="btn-group btn-group-sm">
                          <button class="btn btn-outline-primary" onclick="openProductoForm(${p.id})" title="Editar"><i class="bi bi-pencil-square"></i></button>
                          <button class="btn btn-outline-info" onclick="openKardex(${p.id})" title="Kardex"><i class="bi bi-clock-history"></i></button>
                          <button class="btn btn-outline-danger" onclick="eliminarProducto(${p.id})" title="Desactivar"><i class="bi bi-trash"></i></button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function openProductoForm(id) {
  const u = session.usuario;
  const p = id ? findById(db.productos, id) : null;
  const cats  = db.categorias.map(c => `<option value="${c.id}" ${p && p.categoria_id === c.id ? 'selected' : ''}>${c.nombre}</option>`).join('');
  const provs = db.proveedores.map(pr => `<option value="${pr.id}" ${p && p.proveedor_id === pr.id ? 'selected' : ''}>${pr.nombre}</option>`).join('');
  const sucs  = db.sucursales.map(s => `<option value="${s.id}" ${p && p.sucursal_id === s.id ? 'selected' : (u.sucursal_id === s.id ? 'selected' : '')}>${s.nombre}</option>`).join('');

  openModalForm(
    p ? `Editar Producto #${p.id}` : 'Nuevo Producto',
    `<div class="row g-3">
      <div class="col-md-6"><label class="form-label">Nombre*</label><input class="form-control" name="nombre" value="${p ? p.nombre : ''}" required></div>
      <div class="col-md-6"><label class="form-label">Código de barras*</label><input class="form-control" name="codigo_barras" value="${p ? p.codigo_barras : ''}" required></div>
      <div class="col-md-4"><label class="form-label">Precio*</label><input type="number" step="0.01" min="0.01" class="form-control" name="precio" value="${p ? p.precio : ''}" required></div>
      <div class="col-md-4"><label class="form-label">Stock inicial${p ? ' <small>(solo Kardex)</small>' : '*'}</label><input type="number" min="0" class="form-control" name="stock" value="${p ? p.stock : 0}" ${p ? 'disabled' : ''}></div>
      <div class="col-md-4"><label class="form-label">Caducidad*</label><input type="date" class="form-control" name="fecha_caducidad" value="${p ? p.fecha_caducidad : ''}" required></div>
      <div class="col-md-4"><label class="form-label">Categoría*</label><select class="form-select" name="categoria_id" required>${cats}</select></div>
      <div class="col-md-4"><label class="form-label">Sucursal*</label><select class="form-select" name="sucursal_id" required ${!u.es_admin ? 'disabled' : ''}>${sucs}</select></div>
      <div class="col-md-4"><label class="form-label">Proveedor*</label><select class="form-select" name="proveedor_id" required>${provs}</select></div>
      <div class="col-md-6"><label class="form-label">Tipo empaque</label>
        <select class="form-select" name="tipo_empaque">
          ${['Unidad','Lata','Botella Vidrio','Botella Plastico','Paquete','Tetra Pak'].map(t => `<option value="${t}" ${p && p.tipo_empaque === t ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      </div>
      <div class="col-md-6"><label class="form-label">Unidades por empaque</label><input type="number" min="1" class="form-control" name="unidades_por_empaque" value="${p ? p.unidades_por_empaque : 1}"></div>
    </div>`,
    (fd) => {
      const d = Object.fromEntries(fd.entries());
      const sucFinal = u.es_admin ? Number(d.sucursal_id) : u.sucursal_id;
      if (p) {
        p.nombre = d.nombre; p.codigo_barras = d.codigo_barras;
        p.precio = Number(d.precio); p.fecha_caducidad = d.fecha_caducidad;
        p.categoria_id = Number(d.categoria_id); p.sucursal_id = sucFinal;
        p.proveedor_id = Number(d.proveedor_id);
        p.tipo_empaque = d.tipo_empaque; p.unidades_por_empaque = Number(d.unidades_por_empaque);
        saveDB();
        toast('Producto actualizado');
      } else {
        const stockIni = Number(d.stock) || 0;
        const nuevo = {
          id: db.nextIds.producto++,
          nombre: d.nombre, codigo_barras: d.codigo_barras,
          precio: Number(d.precio), stock: 0, fecha_caducidad: d.fecha_caducidad,
          categoria_id: Number(d.categoria_id), sucursal_id: sucFinal,
          proveedor_id: Number(d.proveedor_id),
          tipo_empaque: d.tipo_empaque, unidades_por_empaque: Number(d.unidades_por_empaque),
          activo: true,
        };
        db.productos.push(nuevo);
        saveDB();
        if (stockIni > 0) registrarMovimiento(nuevo.id, 'ENTRADA', stockIni, 'CREACIÓN DE PRODUCTO / STOCK INICIAL');
        toast('Producto creado y registrado en Kardex');
      }
      closeModal();
      render();
    },
    p ? 'Guardar cambios' : 'Crear producto'
  );
}

function eliminarProducto(id) {
  if (!confirm('¿Desactivar este producto? Dejará de aparecer en el inventario.')) return;
  const p = findById(db.productos, id);
  if (p) { p.activo = false; saveDB(); toast('Producto desactivado', 'warning'); render(); }
}

function openKardex(productoId) {
  const p = findById(db.productos, productoId);
  if (!p) return;
  const movs = db.movimientos.filter(m => m.producto_id === productoId).sort((a, b) => new Date(b.fecha_movimiento) - new Date(a.fecha_movimiento));
  const rows = movs.length === 0 ? '<tr><td colspan="6" class="text-center text-muted">Sin movimientos</td></tr>' :
    movs.map(m => `
      <tr>
        <td class="text-nowrap small">${fmtDateTime(m.fecha_movimiento)}</td>
        <td><span class="badge ${m.tipo_movimiento === 'ENTRADA' ? 'bg-success' : 'bg-danger'}">${m.tipo_movimiento}</span></td>
        <td>${m.motivo}</td>
        <td class="fw-bold ${m.tipo_movimiento === 'ENTRADA' ? 'kardex-entrada' : 'kardex-salida'}">${m.tipo_movimiento === 'ENTRADA' ? '+' : '-'}${m.cantidad}</td>
        <td><span class="badge bg-secondary">${m.saldo_actual}</span></td>
        <td>${userName(m.usuario_id)}</td>
      </tr>
    `).join('');

  openModal(
    `<i class="bi bi-clock-history"></i> Kardex: ${p.nombre}`,
    `<div class="alert alert-info py-2 mb-3">
      <strong>Stock actual:</strong> ${p.stock} ${p.tipo_empaque}(s) · <strong>Total movimientos:</strong> ${movs.length}
    </div>
    <div class="table-responsive">
      <table class="table table-sm table-hover align-middle">
        <thead class="table-light">
          <tr><th>Fecha</th><th>Tipo</th><th>Motivo</th><th>Cant.</th><th>Saldo</th><th>Usuario</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`,
    `<button class="btn btn-warning" onclick="openAjusteKardex(${productoId})"><i class="bi bi-sliders"></i> Ajuste manual</button>
     <button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>`
  );
}

function openAjusteKardex(productoId) {
  openModalForm(
    'Ajuste manual de Kardex',
    `<div class="alert alert-warning small mb-3"><i class="bi bi-info-circle"></i> Usado para demostrar el Kardex. En el sistema real esto se cubre con el módulo de mermas.</div>
    <div class="mb-3"><label class="form-label">Tipo*</label>
      <select class="form-select" name="tipo" required>
        <option value="SALIDA">SALIDA (restar stock)</option>
        <option value="ENTRADA">ENTRADA (sumar stock)</option>
      </select>
    </div>
    <div class="mb-3"><label class="form-label">Cantidad*</label><input type="number" min="1" class="form-control" name="cantidad" value="1" required></div>
    <div class="mb-3"><label class="form-label">Motivo*</label><input class="form-control" name="motivo" value="AJUSTE MANUAL" required></div>`,
    (fd) => {
      const d = Object.fromEntries(fd.entries());
      const r = registrarMovimiento(productoId, d.tipo, Number(d.cantidad), d.motivo);
      if (!r.ok) { toast(r.error, 'danger'); return; }
      toast(`Ajuste registrado. Nuevo saldo: ${r.saldo}`);
      closeModal();
      render();
      openKardex(productoId);
    },
    'Registrar ajuste'
  );
}

// =============== CATEGORÍAS ===============
function renderCategorias() {
  return `
    <div class="card shadow-lg">
      <div class="card-header theme-red d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-tags"></i> Categorías</h4>
        <button class="btn btn-light" onclick="openCategoriaForm()"><i class="bi bi-plus-circle"></i> Nueva</button>
      </div>
      <div class="card-body">
        <table class="table table-hover">
          <thead class="table-light"><tr><th>ID</th><th>Nombre</th><th>Descripción</th><th>Productos</th><th>Acciones</th></tr></thead>
          <tbody>
            ${db.categorias.map(c => {
              const count = db.productos.filter(p => p.categoria_id === c.id && p.activo).length;
              return `
                <tr>
                  <td>${c.id}</td>
                  <td><strong>${c.nombre}</strong></td>
                  <td>${c.descripcion || '—'}</td>
                  <td><span class="badge bg-secondary">${count}</span></td>
                  <td>
                    <div class="btn-group btn-group-sm">
                      <button class="btn btn-outline-primary" onclick="openCategoriaForm(${c.id})"><i class="bi bi-pencil-square"></i></button>
                      <button class="btn btn-outline-danger" onclick="eliminarCategoria(${c.id})"><i class="bi bi-trash"></i></button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openCategoriaForm(id) {
  const c = id ? findById(db.categorias, id) : null;
  openModalForm(
    c ? `Editar Categoría #${c.id}` : 'Nueva Categoría',
    `<div class="mb-3"><label class="form-label">Nombre*</label><input class="form-control" name="nombre" value="${c ? c.nombre : ''}" required></div>
    <div class="mb-3"><label class="form-label">Descripción</label><textarea class="form-control" name="descripcion" rows="3">${c ? c.descripcion : ''}</textarea></div>`,
    (fd) => {
      const d = Object.fromEntries(fd.entries());
      if (c) { c.nombre = d.nombre; c.descripcion = d.descripcion; toast('Categoría actualizada'); }
      else { db.categorias.push({ id: db.nextIds.categoria++, nombre: d.nombre, descripcion: d.descripcion, activo: true }); toast('Categoría creada'); }
      saveDB(); closeModal(); render();
    }
  );
}
function eliminarCategoria(id) {
  const enUso = db.productos.filter(p => p.categoria_id === id && p.activo).length;
  if (enUso > 0) { toast(`No se puede eliminar: ${enUso} producto(s) la usan`, 'danger'); return; }
  if (!confirm('¿Eliminar esta categoría?')) return;
  db.categorias = db.categorias.filter(c => c.id !== id);
  saveDB(); toast('Categoría eliminada'); render();
}

// =============== SUCURSALES ===============
function renderSucursales() {
  return `
    <div class="card shadow-lg">
      <div class="card-header theme-red d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-shop-window"></i> Locales</h4>
        <button class="btn btn-light" onclick="openSucursalForm()"><i class="bi bi-plus-circle"></i> Nuevo Local</button>
      </div>
      <div class="card-body">
        <table class="table table-hover">
          <thead class="table-light"><tr><th>ID</th><th>Nombre</th><th>Ciudad</th><th>Dirección</th><th>Productos</th><th>Acciones</th></tr></thead>
          <tbody>
            ${db.sucursales.map(s => {
              const count = db.productos.filter(p => p.sucursal_id === s.id && p.activo).length;
              return `
                <tr>
                  <td>${s.id}</td>
                  <td><strong>${s.nombre}</strong></td>
                  <td><span class="badge bg-info text-dark">${s.ciudad}</span></td>
                  <td>${s.direccion || '—'}</td>
                  <td><span class="badge bg-secondary">${count}</span></td>
                  <td>
                    <div class="btn-group btn-group-sm">
                      <button class="btn btn-outline-primary" onclick="openSucursalForm(${s.id})"><i class="bi bi-pencil-square"></i></button>
                      <button class="btn btn-outline-danger" onclick="eliminarSucursal(${s.id})"><i class="bi bi-trash"></i></button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openSucursalForm(id) {
  const s = id ? findById(db.sucursales, id) : null;
  openModalForm(
    s ? `Editar Local #${s.id}` : 'Nuevo Local',
    `<div class="mb-3"><label class="form-label">Nombre*</label><input class="form-control" name="nombre" value="${s ? s.nombre : ''}" required></div>
    <div class="mb-3"><label class="form-label">Ciudad*</label><input class="form-control" name="ciudad" value="${s ? s.ciudad : ''}" required></div>
    <div class="mb-3"><label class="form-label">Dirección</label><input class="form-control" name="direccion" value="${s ? s.direccion : ''}"></div>`,
    (fd) => {
      const d = Object.fromEntries(fd.entries());
      if (s) { s.nombre = d.nombre; s.ciudad = d.ciudad; s.direccion = d.direccion; toast('Local actualizado'); }
      else { db.sucursales.push({ id: db.nextIds.sucursal++, nombre: d.nombre, ciudad: d.ciudad, direccion: d.direccion, activo: true }); toast('Local creado'); }
      saveDB(); closeModal(); render();
    }
  );
}
function eliminarSucursal(id) {
  const enUso = db.productos.filter(p => p.sucursal_id === id && p.activo).length;
  if (enUso > 0) { toast(`No se puede eliminar: ${enUso} producto(s) asignados`, 'danger'); return; }
  if (!confirm('¿Eliminar este local?')) return;
  db.sucursales = db.sucursales.filter(s => s.id !== id);
  saveDB(); toast('Local eliminado'); render();
}

// =============== PROVEEDORES ===============
function renderProveedores() {
  return `
    <div class="card shadow-lg">
      <div class="card-header theme-red d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-person-badge"></i> Proveedores</h4>
        <button class="btn btn-light" onclick="openProveedorForm()"><i class="bi bi-plus-circle"></i> Nuevo</button>
      </div>
      <div class="card-body">
        <table class="table table-hover align-middle">
          <thead class="table-light"><tr><th>ID</th><th>Nombre</th><th>RUC</th><th>Teléfono</th><th>Email</th><th>Dirección</th><th>Acciones</th></tr></thead>
          <tbody>
            ${db.proveedores.map(p => `
              <tr>
                <td>${p.id}</td>
                <td><strong>${p.nombre}</strong></td>
                <td><code>${p.ruc}</code></td>
                <td>${p.telefono || '—'}</td>
                <td>${p.email || '—'}</td>
                <td>${p.direccion || '—'}</td>
                <td>
                  <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="openProveedorForm(${p.id})"><i class="bi bi-pencil-square"></i></button>
                    <button class="btn btn-outline-danger" onclick="eliminarProveedor(${p.id})"><i class="bi bi-trash"></i></button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openProveedorForm(id) {
  const p = id ? findById(db.proveedores, id) : null;
  openModalForm(
    p ? `Editar Proveedor #${p.id}` : 'Nuevo Proveedor',
    `<div class="row g-3">
      <div class="col-md-6"><label class="form-label">Nombre*</label><input class="form-control" name="nombre" value="${p ? p.nombre : ''}" required></div>
      <div class="col-md-6"><label class="form-label">RUC*</label><input class="form-control" name="ruc" value="${p ? p.ruc : ''}" required></div>
      <div class="col-md-6"><label class="form-label">Teléfono</label><input class="form-control" name="telefono" value="${p ? p.telefono : ''}"></div>
      <div class="col-md-6"><label class="form-label">Email</label><input type="email" class="form-control" name="email" value="${p ? p.email : ''}"></div>
      <div class="col-12"><label class="form-label">Dirección</label><textarea class="form-control" name="direccion" rows="2">${p ? p.direccion : ''}</textarea></div>
    </div>`,
    (fd) => {
      const d = Object.fromEntries(fd.entries());
      if (p) { Object.assign(p, d); toast('Proveedor actualizado'); }
      else { db.proveedores.push({ id: db.nextIds.proveedor++, ...d, activo: true }); toast('Proveedor creado'); }
      saveDB(); closeModal(); render();
    }
  );
}
function eliminarProveedor(id) {
  const enUso = db.productos.filter(p => p.proveedor_id === id && p.activo).length;
  if (enUso > 0) { toast(`No se puede eliminar: ${enUso} producto(s) asociados`, 'danger'); return; }
  if (!confirm('¿Eliminar este proveedor?')) return;
  db.proveedores = db.proveedores.filter(p => p.id !== id);
  saveDB(); toast('Proveedor eliminado'); render();
}

// =============== USUARIOS ===============
function renderUsuarios() {
  return `
    <div class="card shadow-lg">
      <div class="card-header theme-red d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-people"></i> Usuarios</h4>
        <button class="btn btn-light" onclick="openUsuarioForm()"><i class="bi bi-person-plus"></i> Nuevo</button>
      </div>
      <div class="card-body">
        <table class="table table-hover align-middle">
          <thead class="table-light"><tr><th>ID</th><th>Usuario</th><th>Nombre</th><th>Sucursal</th><th>Rol</th><th>Activo</th><th>Acciones</th></tr></thead>
          <tbody>
            ${db.usuarios.map(u => `
              <tr>
                <td>${u.id}</td>
                <td><strong>${u.username}</strong></td>
                <td>${u.nombre_completo}</td>
                <td>${u.sucursal_id ? sucName(u.sucursal_id) : 'Todas'}</td>
                <td>${u.es_admin ? '<span class="badge bg-danger">Admin</span>' : '<span class="badge bg-primary">Vendedor</span>'}</td>
                <td>${u.activo ? '<span class="badge bg-success">Activo</span>' : '<span class="badge bg-secondary">Inactivo</span>'}</td>
                <td>
                  <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="openUsuarioForm(${u.id})"><i class="bi bi-pencil-square"></i></button>
                    ${u.id !== session.usuario.id ? `<button class="btn btn-outline-danger" onclick="eliminarUsuario(${u.id})"><i class="bi bi-trash"></i></button>` : ''}
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openUsuarioForm(id) {
  const u = id ? findById(db.usuarios, id) : null;
  const sucs = `<option value="">Todas</option>` + db.sucursales.map(s => `<option value="${s.id}" ${u && u.sucursal_id === s.id ? 'selected' : ''}>${s.nombre}</option>`).join('');
  openModalForm(
    u ? `Editar Usuario #${u.id}` : 'Nuevo Usuario',
    `<div class="row g-3">
      <div class="col-md-6"><label class="form-label">Usuario*</label><input class="form-control" name="username" value="${u ? u.username : ''}" ${u ? 'disabled' : 'required'}></div>
      <div class="col-md-6"><label class="form-label">${u ? 'Nueva contraseña (opcional)' : 'Contraseña*'}</label><input type="password" class="form-control" name="password" ${u ? '' : 'required'}></div>
      <div class="col-12"><label class="form-label">Nombre completo*</label><input class="form-control" name="nombre_completo" value="${u ? u.nombre_completo : ''}" required></div>
      <div class="col-md-6"><label class="form-label">Sucursal</label><select class="form-select" name="sucursal_id">${sucs}</select></div>
      <div class="col-md-6 d-flex align-items-end"><div class="form-check"><input class="form-check-input" type="checkbox" name="es_admin" ${u && u.es_admin ? 'checked' : ''} id="chkAdmin"><label class="form-check-label" for="chkAdmin">Es Administrador</label></div></div>
    </div>`,
    (fd) => {
      const d = Object.fromEntries(fd.entries());
      const esAdmin = fd.get('es_admin') === 'on';
      if (u) {
        u.nombre_completo = d.nombre_completo;
        u.sucursal_id = d.sucursal_id ? Number(d.sucursal_id) : null;
        u.es_admin = esAdmin;
        toast('Usuario actualizado');
      } else {
        db.usuarios.push({
          id: db.nextIds.usuario++,
          username: d.username, nombre_completo: d.nombre_completo,
          sucursal_id: d.sucursal_id ? Number(d.sucursal_id) : null,
          es_admin: esAdmin, activo: true,
        });
        toast('Usuario creado');
      }
      saveDB(); closeModal(); render();
    }
  );
}
function eliminarUsuario(id) {
  if (!confirm('¿Eliminar este usuario?')) return;
  db.usuarios = db.usuarios.filter(u => u.id !== id);
  saveDB(); toast('Usuario eliminado'); render();
}

// =============== DESPACHOS ===============
function renderDespachos() {
  const list = despachosVisibles();
  return `
    <div class="card shadow-lg">
      <div class="card-header theme-red d-flex justify-content-between align-items-center">
        <h4 class="mb-0"><i class="bi bi-truck"></i> Despachos</h4>
        <button class="btn btn-light" onclick="openDespachoForm()"><i class="bi bi-plus-circle"></i> Nuevo Despacho</button>
      </div>
      <div class="card-body">
        <div class="table-responsive">
          <table class="table table-hover align-middle">
            <thead class="table-light">
              <tr><th>ID</th><th>Fecha</th><th>Proveedor</th><th>Sucursal</th><th>Prod.</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `<tr><td colspan="7" class="text-center text-muted py-4">No hay despachos</td></tr>` :
                list.map(d => {
                  const totalItems = db.despacho_detalle.filter(x => x.despacho_id === d.id).length;
                  const rowClass = d.estado === 'RECIBIDO' ? 'table-success' : d.estado === 'CANCELADO' ? 'table-danger' : 'table-warning';
                  return `
                    <tr class="${rowClass}">
                      <td>${d.id}</td>
                      <td>${fmtDate(d.fecha_creacion)}</td>
                      <td>${provName(d.proveedor_id)}</td>
                      <td>${sucName(d.sucursal_id)}</td>
                      <td><span class="badge bg-primary rounded-pill">${totalItems}</span></td>
                      <td><span class="badge badge-estado-${d.estado}">${d.estado}</span></td>
                      <td>
                        <div class="btn-group btn-group-sm">
                          <button class="btn btn-outline-primary" onclick="openDespachoDetalle(${d.id})" title="Detalles"><i class="bi bi-eye"></i></button>
                          ${d.estado === 'PENDIENTE' ? `
                            <button class="btn btn-outline-success" onclick="recibirDespacho(${d.id})" title="Recibir"><i class="bi bi-check-circle"></i></button>
                            <button class="btn btn-outline-danger" onclick="cancelarDespacho(${d.id})" title="Cancelar"><i class="bi bi-x-circle"></i></button>
                            <button class="btn btn-outline-secondary" onclick="eliminarDespacho(${d.id})" title="Eliminar"><i class="bi bi-trash"></i></button>
                          ` : ''}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function openDespachoForm() {
  const proveedores = db.proveedores.map(p => `<option value="${p.id}">${p.nombre}</option>`).join('');
  const sucursales = db.sucursales.map(s => `<option value="${s.id}">${s.nombre}</option>`).join('');
  const productos = db.productos.filter(p => p.activo).map(p => `<option value="${p.id}" data-precio="${p.precio}">${p.nombre} (Stock: ${p.stock})</option>`).join('');

  openModal(
    'Nuevo Despacho',
    `<div class="row g-3">
      <div class="col-md-6"><label class="form-label">Proveedor*</label><select class="form-select" id="desp-prov">${proveedores}</select></div>
      <div class="col-md-6"><label class="form-label">Sucursal destino*</label><select class="form-select" id="desp-suc">${sucursales}</select></div>
      <div class="col-12"><label class="form-label">Notas</label><textarea class="form-control" id="desp-notas" rows="2"></textarea></div>
    </div>

    <div class="card mt-3 bg-light">
      <div class="card-body">
        <h6>Agregar producto</h6>
        <div class="row g-2">
          <div class="col-md-5"><select id="cart-prod" class="form-select" onchange="actualizarPrecioDesp()">${productos}</select></div>
          <div class="col-md-2"><input type="number" id="cart-cant" class="form-control" min="1" value="1" placeholder="Cant."></div>
          <div class="col-md-2"><input type="number" step="0.01" id="cart-precio" class="form-control" placeholder="Precio"></div>
          <div class="col-md-3"><button type="button" class="btn theme-red-btn w-100" onclick="agregarAlCarritoDesp()"><i class="bi bi-plus-lg"></i> Agregar</button></div>
        </div>
      </div>
    </div>

    <h6 class="mt-3">Productos en el despacho</h6>
    <table class="table table-sm table-bordered" id="tabla-carrito">
      <thead><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th><th></th></tr></thead>
      <tbody id="carrito-body"><tr><td colspan="5" class="text-center text-muted">Sin productos</td></tr></tbody>
    </table>`,
    `<button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
     <button class="btn theme-red-btn" onclick="guardarDespacho()">Registrar despacho</button>`,
    'modal-lg'
  );

  window._cart = [];
}

function actualizarPrecioDesp() {
  const sel = document.getElementById('cart-prod');
  const opt = sel.options[sel.selectedIndex];
  if (opt) document.getElementById('cart-precio').value = opt.dataset.precio;
}

function agregarAlCarritoDesp() {
  const pid = Number(document.getElementById('cart-prod').value);
  const cant = Number(document.getElementById('cart-cant').value);
  const precio = Number(document.getElementById('cart-precio').value);
  if (!pid || !cant || cant <= 0 || !precio || precio <= 0) return toast('Complete todos los campos', 'warning');
  const existente = window._cart.findIndex(x => x.producto_id === pid);
  if (existente >= 0) window._cart[existente].cantidad += cant;
  else window._cart.push({ producto_id: pid, cantidad: cant, precio_unitario: precio });
  renderCarrito();
}

function renderCarrito() {
  const body = document.getElementById('carrito-body');
  if (!body) return;
  if (!window._cart || window._cart.length === 0) {
    body.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Sin productos</td></tr>';
    return;
  }
  body.innerHTML = window._cart.map((it, i) => {
    const p = findById(db.productos, it.producto_id);
    return `<tr>
      <td>${p ? p.nombre : '?'}</td>
      <td>${it.cantidad}</td>
      <td>${fmtMoney(it.precio_unitario)}</td>
      <td>${fmtMoney(it.cantidad * it.precio_unitario)}</td>
      <td><button type="button" class="btn btn-sm btn-danger" onclick="quitarDelCarrito(${i})"><i class="bi bi-trash"></i></button></td>
    </tr>`;
  }).join('');
}

function quitarDelCarrito(i) {
  window._cart.splice(i, 1);
  renderCarrito();
}

function guardarDespacho() {
  const prov = Number(document.getElementById('desp-prov').value);
  const suc = Number(document.getElementById('desp-suc').value);
  const notas = document.getElementById('desp-notas').value;
  if (!prov || !suc) return toast('Seleccione proveedor y sucursal', 'warning');
  if (!window._cart || window._cart.length === 0) return toast('Agregue al menos un producto', 'warning');

  const nuevoDesp = {
    id: db.nextIds.despacho++,
    proveedor_id: prov, sucursal_id: suc,
    fecha_creacion: new Date().toISOString(),
    fecha_recibido: null, estado: 'PENDIENTE', notas,
    usuario_creacion_id: session.usuario.id,
  };
  db.despachos.push(nuevoDesp);
  window._cart.forEach(it => {
    db.despacho_detalle.push({
      id: db.nextIds.despacho_detalle++,
      despacho_id: nuevoDesp.id,
      ...it,
    });
  });
  saveDB();
  toast('Despacho creado');
  closeModal();
  render();
}

function openDespachoDetalle(id) {
  const d = findById(db.despachos, id);
  const items = db.despacho_detalle.filter(x => x.despacho_id === id);
  const total = items.reduce((s, it) => s + it.cantidad * it.precio_unitario, 0);
  openModal(
    `Despacho #${d.id} <span class="badge badge-estado-${d.estado}">${d.estado}</span>`,
    `<p><strong>Proveedor:</strong> ${provName(d.proveedor_id)}</p>
     <p><strong>Sucursal:</strong> ${sucName(d.sucursal_id)}</p>
     <p><strong>Creado:</strong> ${fmtDateTime(d.fecha_creacion)}</p>
     ${d.fecha_recibido ? `<p><strong>Recibido:</strong> ${fmtDate(d.fecha_recibido)}</p>` : ''}
     ${d.notas ? `<p><strong>Notas:</strong> ${d.notas}</p>` : ''}
     <table class="table table-sm table-bordered">
       <thead class="table-light"><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr></thead>
       <tbody>
         ${items.map(it => {
           const p = findById(db.productos, it.producto_id);
           return `<tr><td>${p ? p.nombre : '?'}</td><td>${it.cantidad}</td><td>${fmtMoney(it.precio_unitario)}</td><td>${fmtMoney(it.cantidad * it.precio_unitario)}</td></tr>`;
         }).join('')}
       </tbody>
       <tfoot><tr><td colspan="3" class="text-end"><strong>Total:</strong></td><td><strong>${fmtMoney(total)}</strong></td></tr></tfoot>
     </table>`
  );
}

function recibirDespacho(id) {
  const d = findById(db.despachos, id);
  if (!d || d.estado !== 'PENDIENTE') { toast('No se puede recibir', 'danger'); return; }
  if (!confirm(`¿Recibir despacho #${id}?\nSe sumará stock y se registrará en el Kardex.`)) return;
  const items = db.despacho_detalle.filter(x => x.despacho_id === id);
  items.forEach(it => registrarMovimiento(it.producto_id, 'ENTRADA', it.cantidad, `RECEPCIÓN DESPACHO #${id}`));
  d.estado = 'RECIBIDO';
  d.fecha_recibido = new Date().toISOString();
  saveDB();
  toast(`Despacho #${id} recibido. ${items.length} movimiento(s) en Kardex`);
  render();
}

function cancelarDespacho(id) {
  if (!confirm('¿Cancelar este despacho? No se modificará stock.')) return;
  const d = findById(db.despachos, id);
  if (d) { d.estado = 'CANCELADO'; saveDB(); toast('Despacho cancelado', 'warning'); render(); }
}

function eliminarDespacho(id) {
  if (!confirm('¿Eliminar este despacho?')) return;
  db.despachos = db.despachos.filter(d => d.id !== id);
  db.despacho_detalle = db.despacho_detalle.filter(x => x.despacho_id !== id);
  saveDB(); toast('Despacho eliminado'); render();
}

// =============== MERMAS ===============
function renderMermas() {
  const u = session.usuario;
  const mermas = mermasVisibles();
  const prods = productosVisibles();
  const despachos = despachosVisibles().filter(d => d.estado !== 'CANCELADO');

  return `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0 p-2 rounded theme-red"><i class="bi bi-exclamation-triangle"></i> Gestión de Mermas</h4>
      <div class="small text-muted">
        <i class="bi bi-info-circle"></i> Límite permitido: <b>${LIMITE_MERMA_PCT}%</b> sobre stock
      </div>
    </div>

    <div class="card shadow-sm mb-4">
      <div class="card-header theme-red text-white"><h5 class="mb-0"><i class="bi bi-plus-circle"></i> Registrar nueva merma</h5></div>
      <div class="card-body">
        <form onsubmit="event.preventDefault(); registrarMerma(event);">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label fw-bold">Filtrar por Proveedor:</label>
              <select class="form-select" id="merm-prov-filter" onchange="actualizarProductosMerma()">
                <option value="">Todos los proveedores...</option>
                ${db.proveedores.map(pr => `<option value="${pr.id}">${pr.nombre}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Despacho de origen (opcional):</label>
              <select class="form-select" id="merm-despacho">
                <option value="">Merma de stock general (sin despacho)</option>
                ${despachos.map(d => `<option value="${d.id}">Despacho #${d.id} - ${fmtDate(d.fecha_creacion)} - ${provName(d.proveedor_id)}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Producto*</label>
              <select class="form-select" id="merm-producto" onchange="actualizarPorcentajeMerma()" required>
                <option value="">Seleccione un producto...</option>
                ${prods.map(p => `<option value="${p.id}" data-stock="${p.stock}" data-up="${p.unidades_por_empaque}">${p.nombre} (Stock: ${p.stock})</option>`).join('')}
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Local*</label>
              <select class="form-select" id="merm-sucursal" required ${!u.es_admin ? 'disabled' : ''}>
                ${db.sucursales.map(s => `<option value="${s.id}" ${!u.es_admin && u.sucursal_id === s.id ? 'selected' : ''}>${s.nombre}</option>`).join('')}
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Cantidad perdida*</label>
              <div class="input-group">
                <input type="number" class="form-control" id="merm-cantidad" min="1" value="1" oninput="actualizarPorcentajeMerma()" required>
                <select class="form-select" id="merm-unidad" onchange="actualizarPorcentajeMerma()" style="max-width: 130px;">
                  <option value="Unidad">Unidad(es)</option>
                  <option value="Caja">Caja(s)</option>
                  <option value="Botella">Botella(s)</option>
                </select>
              </div>
              <small id="merm-pct" class="fw-bold d-block mt-1"></small>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold">Motivo*</label>
              <select class="form-select" id="merm-motivo" required>
                <option value="MANIPULACION">MANIPULACION</option>
                <option value="TRANSPORTE">TRANSPORTE</option>
                <option value="CADUCIDAD">CADUCIDAD</option>
                <option value="ROBO">ROBO</option>
                <option value="DANIO">DAÑO</option>
                <option value="OTRO">OTRO</option>
              </select>
            </div>
            <div class="col-12">
              <label class="form-label fw-bold">Observaciones</label>
              <textarea class="form-control" id="merm-obs" rows="2" placeholder="Ej: Botellas rotas durante el transporte"></textarea>
            </div>
          </div>
          <button type="submit" class="btn theme-red-btn mt-3">
            <i class="bi bi-save"></i> Registrar merma
          </button>
        </form>
      </div>
    </div>

    <div class="card shadow-sm">
      <div class="card-header bg-warning text-dark">
        <h5 class="mb-0"><i class="bi bi-clock-history"></i> Historial de mermas</h5>
      </div>
      <div class="card-body table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>ID</th><th>Producto</th><th>Cantidad</th><th>Motivo</th>
              <th>Sucursal</th><th>Usuario</th><th>Fecha</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${mermas.length === 0
              ? `<tr><td colspan="8" class="text-center text-muted py-4">Sin mermas registradas</td></tr>`
              : mermas.map(m => {
                  const p = findById(db.productos, m.producto_id);
                  return `
                    <tr>
                      <td>${m.id}</td>
                      <td>${p ? p.nombre : '—'}</td>
                      <td><span class="badge bg-danger">${m.cantidad} ${m.tipo_empaque}</span></td>
                      <td>${m.motivo_tipo}</td>
                      <td>${sucName(m.sucursal_id)}</td>
                      <td>${userName(m.usuario_id)}</td>
                      <td>${fmtDateTime(m.fecha_merma)}</td>
                      <td>
                        <div class="btn-group btn-group-sm">
                          <button class="btn btn-outline-primary" onclick="abrirEditarMerma(${m.id})" title="Editar">
                            <i class="bi bi-pencil-square"></i>
                          </button>
                          <button class="btn btn-outline-danger" onclick="anularMerma(${m.id})" title="Anular">
                            <i class="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function actualizarProductosMerma() {
  const provId = Number(document.getElementById('merm-prov-filter').value) || null;
  const prods = productosVisibles().filter(p => !provId || p.proveedor_id === provId);
  const sel = document.getElementById('merm-producto');
  sel.innerHTML = '<option value="">Seleccione un producto...</option>' +
    prods.map(p => `<option value="${p.id}" data-stock="${p.stock}" data-up="${p.unidades_por_empaque}">${p.nombre} (Stock: ${p.stock})</option>`).join('');
  actualizarPorcentajeMerma();
}

function actualizarPorcentajeMerma() {
  const sel = document.getElementById('merm-producto');
  const cantEl = document.getElementById('merm-cantidad');
  const uniEl = document.getElementById('merm-unidad');
  const pctEl = document.getElementById('merm-pct');
  if (!sel || !cantEl || !uniEl || !pctEl) return;

  const prodId = Number(sel.value);
  const prod = findById(db.productos, prodId);
  if (!prod) { pctEl.textContent = ''; return; }

  const cant = Number(cantEl.value) || 0;
  const unidad = uniEl.value;
  const up = prod.unidades_por_empaque || 1;
  const unidadesReales = unidad === 'Unidad' ? cant : cant * up;
  const base = prod.stock || 0;

  if (unidadesReales > 0 && base > 0) {
    const pct = (unidadesReales / base) * 100;
    const fuera = pct > LIMITE_MERMA_PCT;
    pctEl.className = `fw-bold d-block mt-1 ${fuera ? 'text-danger' : 'text-success'}`;
    pctEl.innerHTML = fuera
      ? `<i class="bi bi-exclamation-octagon-fill"></i> ¡Alerta! Representa un ${pct.toFixed(2)}% (Supera el ${LIMITE_MERMA_PCT}% permitido)`
      : `<i class="bi bi-check-circle-fill"></i> Representa un ${pct.toFixed(2)}% (Dentro del límite)`;
  } else {
    pctEl.textContent = '';
  }
}

function registrarMerma(e) {
  const u = session.usuario;
  const prodId = Number(document.getElementById('merm-producto').value);
  const cant = Number(document.getElementById('merm-cantidad').value);
  const unidad = document.getElementById('merm-unidad').value;
  const motivo = document.getElementById('merm-motivo').value;
  const obs = document.getElementById('merm-obs').value;
  const despachoId = Number(document.getElementById('merm-despacho').value) || null;
  const sucEl = document.getElementById('merm-sucursal');
  const sucId = u.es_admin ? Number(sucEl.value) : u.sucursal_id;

  if (!prodId || !cant || cant <= 0 || !sucId) {
    toast('Complete todos los campos', 'warning');
    return;
  }

  const prod = findById(db.productos, prodId);
  if (!prod) { toast('Producto no encontrado', 'danger'); return; }

  const up = prod.unidades_por_empaque || 1;
  const cantTotal = unidad === 'Unidad' ? cant : cant * up;

  if (prod.stock < cantTotal) {
    toast(`Stock insuficiente. Disponible: ${prod.stock}`, 'danger');
    return;
  }

  const pct = (cantTotal / prod.stock) * 100;
  if (pct > LIMITE_MERMA_PCT) {
    if (!confirm(`La merma representa ${pct.toFixed(2)}%, superando el ${LIMITE_MERMA_PCT}% permitido.\n¿Desea continuar?`)) {
      return;
    }
  }

  const nuevaMerma = {
    id: db.nextIds.merma++,
    producto_id: prodId,
    sucursal_id: sucId,
    usuario_id: u.id,
    despacho_id: despachoId,
    cantidad: cantTotal,
    cantidad_empaques: cant,
    tipo_empaque: unidad,
    unidades_por_empaque: up,
    motivo_tipo: motivo,
    motivo_detalle: obs,
    fecha_merma: new Date().toISOString(),
    activo: true,
  };
  db.mermas.push(nuevaMerma);

  const r = registrarMovimiento(prodId, 'SALIDA', cantTotal, `MERMA #${nuevaMerma.id} - ${motivo}`);
  if (!r.ok) {
    db.mermas.pop();
    toast(r.error, 'danger');
    return;
  }

  saveDB();
  toast(`Merma registrada. Stock actual: ${r.saldo}`);
  render();
}

function anularMerma(id) {
  if (!confirm('¿Anular esta merma? Se restaurará el stock perdido.')) return;
  const m = findById(db.mermas, id);
  if (!m || !m.activo) return;

  m.activo = false;
  const r = registrarMovimiento(m.producto_id, 'ENTRADA', m.cantidad, `ANULACIÓN MERMA #${id}`);

  saveDB();
  toast(r.ok ? `Merma anulada. Stock restaurado a ${r.saldo}` : 'Merma anulada', 'warning');
  render();
}

function abrirEditarMerma(id) {
  const m = findById(db.mermas, id);
  if (!m) return;
  const prod = findById(db.productos, m.producto_id);

  openModalForm(
    `Editar Merma #${m.id}`,
    `<div class="alert alert-info small mb-3">
      <i class="bi bi-info-circle"></i>
      La <b>cantidad</b>, <b>producto</b> y <b>sucursal</b> no se pueden modificar (ya impactaron en el Kardex).
      Si necesitas corregir la cantidad, anula esta merma y crea una nueva.
    </div>

    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label">Producto</label>
        <input class="form-control" value="${prod ? prod.nombre : '—'}" disabled>
      </div>
      <div class="col-md-6">
        <label class="form-label">Cantidad</label>
        <input class="form-control" value="${m.cantidad} ${m.tipo_empaque}" disabled>
      </div>
      <div class="col-12">
        <label class="form-label fw-bold">Motivo*</label>
        <select class="form-select" name="motivo_tipo" required>
          ${['MANIPULACION','TRANSPORTE','CADUCIDAD','ROBO','DANIO','OTRO'].map(t =>
            `<option value="${t}" ${m.motivo_tipo === t ? 'selected' : ''}>${t}</option>`
          ).join('')}
        </select>
      </div>
      <div class="col-12">
        <label class="form-label fw-bold">Observaciones</label>
        <textarea class="form-control" name="motivo_detalle" rows="2">${m.motivo_detalle || ''}</textarea>
      </div>
    </div>`,
    (fd) => {
      m.motivo_tipo = fd.get('motivo_tipo');
      m.motivo_detalle = fd.get('motivo_detalle');
      saveDB();
      toast('Merma actualizada');
      closeModal();
      render();
    },
    'Guardar cambios'
  );
}

// =============== MODAL SYSTEM ===============
function openModal(title, body, footer = '', size = '') {
  $('#modal-root').innerHTML = `
    <div class="modal show d-block" style="background:rgba(0,0,0,0.5)" onclick="if(event.target===this) closeModal()">
      <div class="modal-dialog ${size}">
        <div class="modal-content">
          <div class="modal-header theme-red">
            <h5 class="modal-title">${title}</h5>
            <button class="btn-close btn-close-white" onclick="closeModal()"></button>
          </div>
          <div class="modal-body">${body}</div>
          <div class="modal-footer">${footer || '<button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>'}</div>
        </div>
      </div>
    </div>
  `;
}

function openModalForm(title, bodyHTML, onSubmit, submitLabel = 'Guardar') {
  openModal(
    title,
    `<form id="modal-form">${bodyHTML}
      <div class="mt-3 d-flex justify-content-end gap-2">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
        <button type="submit" class="btn theme-red-btn">${submitLabel}</button>
      </div>
    </form>`
  );
  document.getElementById('modal-form').onsubmit = (e) => {
    e.preventDefault();
    onSubmit(new FormData(e.target));
  };
}

function closeModal() { $('#modal-root').innerHTML = ''; }

// =============== BOOT ===============
loadDB();
loadSession();
render();

// Re-inicializar dropdowns
window.addEventListener('click', () => {
  if (window.bootstrap && window.bootstrap.Dropdown) {
    document.querySelectorAll('[data-bs-toggle="dropdown"]').forEach(el => {
      if (!el._bootstrapInstance) {
        el._bootstrapInstance = window.bootstrap.Dropdown.getOrCreateInstance(el);
      }
    });
  }
}, { once: true });