const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (_req, res) => {
  const now = new Date().toLocaleString();
  const host = os.hostname();
  const env  = process.env.NODE_ENV || 'Production';

  const html = `<!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8"/>
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <title>Demo · Docker + Rancher · Node</title>
    <style>
      :root{
        --bg1:#0f172a; --bg2:#1e293b;
        --text:#e6e8ee; --muted:#b9c0d0;
        --brand:#22d3ee; --brand2:#60a5fa; --ok:#10b981;
        --card:rgba(255,255,255,.08);
      }
      *{box-sizing:border-box} html,body{height:100%}
      body{
        margin:0; color:var(--text);
        font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial;
        background:
          radial-gradient(1100px 700px at 10% 15%, #c5b095ff 0%, transparent 40%),
          radial-gradient(900px 600px at 90% 85%, #7c3aed 0%, transparent 35%),
          linear-gradient(135deg,var(--bg1),var(--bg2));
        background-size: 200% 200%;
        animation:bgmove 18s ease-in-out infinite;
      }
      @keyframes bgmove{0%,100%{background-position:0% 50%, 100% 50%, 0 0}
                        50%{background-position:100% 50%, 0% 50%, 100% 100%}}

      .wrap{max-width:1100px;margin:0 auto;padding:34px}
      .hero{
        border:1px solid rgba(255,255,255,.15);
        background:linear-gradient(180deg, rgba(255,255,255,.15), rgba(255,255,255,.06));
        border-radius:24px; padding:28px; backdrop-filter: blur(10px);
        box-shadow:0 18px 50px rgba(0,0,0,.35); position:relative; overflow:hidden;
      }
      .hero::after{
        content:""; position:absolute; inset:-2px; border-radius:26px;
        background: conic-gradient(from 180deg at 50% 50%, rgba(34,211,238,.5), rgba(96,165,250,.5), rgba(34,211,238,.5));
        filter: blur(26px); opacity:.18; z-index:-1;
      }
      .title{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
      .logo{
        width:62px;height:62px;border-radius:16px;display:grid;place-items:center;
        background:linear-gradient(135deg,var(--brand),var(--brand2));
        box-shadow:0 0 0 2px rgba(34,211,238,.35), 0 14px 36px rgba(34,211,238,.25);
        animation:float 6s ease-in-out infinite;
      }
      .logo svg{width:36px;height:36px;fill:#0b1220}
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}

      h1{margin:0;font-weight:900;letter-spacing:.2px;
         font-size:clamp(1.6rem,1.1rem + 1.6vw,2.2rem)}
      .sub{color:var(--muted);margin:.4rem 0 1rem}

      .chips{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}
      .chip{padding:7px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.2);
            background:rgba(255,255,255,.08);font-weight:700}
      .dot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:7px}
      .ok{background:var(--ok)} .info{background:var(--brand)}

      .grid{display:grid;gap:14px;margin-top:20px;
            grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
      .tile{
        border:1px solid rgba(255,255,255,.14);
        background:rgba(255,255,255,.08);
        border-radius:16px; padding:16px 18px;
        transform: translateY(6px); opacity:0; animation:pop .6s ease forwards;
      }
      .tile:nth-child(1){animation-delay:.05s}
      .tile:nth-child(2){animation-delay:.12s}
      .tile:nth-child(3){animation-delay:.19s}
      .tile:nth-child(4){animation-delay:.26s}
      @keyframes pop{to{transform:translateY(0);opacity:1}}
      .k{font-size:.85rem;color:#cdd5e1} .v{font-weight:800} .mono{font-family:ui-monospace,Consolas,monospace}

      /* Secciones temáticas */
      section{
        margin-top:30px;padding:22px;border-radius:20px;
        border:1px solid rgba(255,255,255,.15);
        background:linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,.05));
        backdrop-filter: blur(6px);
      }
      section h2{margin:0 0 10px;font-size:clamp(1.2rem,1rem + .8vw,1.6rem)}
      .cards{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
      .card{
        padding:16px;border-radius:14px;border:1px solid rgba(255,255,255,.18);
        background:rgba(255,255,255,.08); position:relative; overflow:hidden;
      }
      .card b{display:block;margin-bottom:8px}
      .shine{
        position:absolute; inset:auto -50% -50% auto; width:120%; height:120%;
        background: radial-gradient(closest-side, rgba(255,255,255,.25), transparent 70%);
        transform: rotate(25deg); filter: blur(22px); opacity:.25; pointer-events:none;
        animation:shine 3.5s linear infinite;
      }
      @keyframes shine{from{transform:translateX(-40%) rotate(25deg)} to{transform:translateX(40%) rotate(25deg)}}

      /* Firma */
      .signature{
        margin-top:26px; text-align:center;
      }
      .name{
        font-family: "Segoe UI", Poppins, system-ui, -apple-system, sans-serif;
        font-weight: 900; letter-spacing:.6px;
        font-size:clamp(1.4rem,1.1rem + 1.4vw,2rem);
        background:linear-gradient(135deg,#ffffff,#bbf7ff,#93c5fd);
        -webkit-background-clip:text; background-clip:text; color:transparent;
        text-shadow: 0 10px 40px rgba(96,165,250,.25);
      }
      .placeholder{
        opacity:.85;color:#dbeafe;font-style:italic;font-size:.95rem
      }
      .links{margin-top:14px;display:flex;justify-content:center;gap:12px;flex-wrap:wrap}
      .btn{
        appearance:none;border:0;cursor:pointer;text-decoration:none;
        padding:10px 16px;border-radius:12px;font-weight:800;
        background:linear-gradient(135deg,var(--brand),var(--brand2));
        color:#0b1220; box-shadow:0 0 0 2px rgba(34,211,238,.35), 0 14px 36px rgba(34,211,238,.25);
        transition: transform .12s ease;
      }
      .btn:hover{transform:translateY(-1px)}
      .btn.ghost{background:transparent;color:var(--text);border:1px solid rgba(255,255,255,.25);box-shadow:none}
    </style>
  </head>
  <body>
    <div class="wrap">
      <!-- HERO -->
      <div class="hero">
        <div class="title">
          <div class="logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" aria-label="Logo"><path d="M12 2l3.5 6.5L22 10l-6 4.5L18 22l-6-3.5L6 22l2-7.5L2 10l6.5-1.5L12 2z"/></svg>
          </div>
          <div>
            <h1>Docker + Rancher Desktop (k3s) · Node.js</h1>
            <div class="sub">Despliegue activo y saludable en Kubernetes.</div>
            <div class="chips">
              <span class="chip"><span class="dot ok"></span> Salud OK</span>
              <span class="chip"><span class="dot" style="background:var(--brand)"></span> Entorno: <b>${env}</b></span>
            </div>
          </div>
        </div>

        <div class="grid">
          <div class="tile"><div class="k">Pod / Hostname</div><div class="v mono">${host}</div></div>
          <div class="tile"><div class="k">Última actualización</div><div class="v">${now}</div></div>
          <div class="tile"><div class="k">Puerto interno</div><div class="v mono">3000/TCP</div></div>
          <div class="tile"><div class="k">Ruta de salud</div><div class="v mono">GET /salud → 200 OK</div></div>
        </div>
      </div>

      <!-- SECCIÓN: Docker -->
      <section>
        <h2>Docker</h2>
        <div class="cards">
          <div class="card">
            <b>¿Qué es?</b>
            Docker empaqueta apps y dependencias en <i>contenedores</i> portables y reproducibles.
            <div class="shine"></div>
          </div>
          <div class="card">
            <b>Funciones clave</b>
            • Build de imágenes • Aislamiento por contenedor • Registro de imágenes • Redes/volúmenes.
            <div class="shine"></div>
          </div>
          <div class="card">
            <b>Propiedades</b>
            Ligero, rápido de iniciar, inmutable, versionado por <span class="mono">tag</span>, compatible multi-plataforma.
            <div class="shine"></div>
          </div>
        </div>
      </section>

      <!-- SECCIÓN: Rancher Desktop (Kubernetes) -->
      <section>
        <h2>Rancher Desktop (Kubernetes k3s)</h2>
        <div class="cards">
          <div class="card">
            <b>¿Qué es?</b>
            Entorno local que ejecuta Kubernetes (k3s) y administra imágenes con containerd/nerdctl.
            <div class="shine"></div>
          </div>
          <div class="card">
            <b>Funciones</b>
            Orquestación de Pods, Services, Deployments, Ingress; autoescalado; configuraciones y secretos.
            <div class="shine"></div>
          </div>
          <div class="card">
            <b>Propiedades</b>
            Ligero, ideal para desarrollo; dashboard integrado; soporte para NodePort/Ingress; multi-namespace.
            <div class="shine"></div>
          </div>
        </div>
      </section>

      <!-- SECCIÓN: ¿Por qué es importante? -->
      <section>
        <h2>¿Por qué es importante?</h2>
        <div class="cards">
          <div class="card">
            <b>Consistencia</b>
            “Corre en mi máquina” deja de ser un problema: build único que funciona en todos lados.
            <div class="shine"></div>
          </div>
          <div class="card">
            <b>Escalabilidad</b>
            Kubernetes agenda y replica contenedores para manejar carga y tolerar fallos.
            <div class="shine"></div>
          </div>
          <div class="card">
            <b>Entrega continua</b>
            Versiones predecibles, despliegues progresivos y rollbacks seguros.
            <div class="shine"></div>
          </div>
        </div>
        <p class="placeholder">¿Quieres agregar más detalle (e.g., costos, seguridad, observabilidad)? Aquí podemos colocar gráficos o KPIs.</p>
      </section>

      <!-- Firma -->
      <div class="signature">
        <div class="name">Mike Yeremi Bello Alonzo</div>
        <div class="links">
          <a class="btn" href="/salud" target="_blank" rel="noreferrer">Probar /salud</a>
          <a class="btn ghost" href="https://docs.docker.com/" target="_blank" rel="noreferrer">Docs Docker</a>
          <a class="btn ghost" href="https://kubernetes.io/docs/home/" target="_blank" rel="noreferrer">Docs Kubernetes</a>
        </div>
      </div>
    </div>
  </body>
  </html>`;
  res.send(html);
});

app.get('/salud', (_req, res) => res.status(200).send('OK'));

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
