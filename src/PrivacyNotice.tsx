import { useState } from 'react'
import { startAnalytics } from './analytics'

const key = 'innova-analytics-choice'
const panel = { position: 'fixed', zIndex: 9999, bottom: 16, left: 16, right: 16, maxWidth: 540, padding: 20, background: '#171717', color: '#fff', border: '1px solid #a51c30', borderRadius: 14, boxShadow: '0 8px 32px #0009', fontSize: 14 } as const
const button = { padding: '10px 14px', borderRadius: 8, border: '1px solid #d33', background: '#9e182d', color: '#fff', cursor: 'pointer', marginRight: 8, marginTop: 8 } as const

export default function PrivacyNotice() {
  const [open, setOpen] = useState(() => !localStorage.getItem(key))
  const [details, setDetails] = useState(false)
  function choose(accepted: boolean) {
    localStorage.setItem(key, accepted ? 'accepted' : 'rejected')
    if (accepted) startAnalytics()
    else if (window.confirm('Para aplicar la elección, se volverá a cargar la página.')) window.location.reload()
    setOpen(false)
  }
  return <>
    <button type="button" onClick={() => { setDetails(true); setOpen(true) }} style={{ position: 'fixed', bottom: 8, left: 8, zIndex: 100, background: '#222', color: '#fff', border: '1px solid #777', borderRadius: 6, padding: '6px 9px', fontSize: 12, cursor: 'pointer' }}>Privacidad y cookies</button>
    {open && <section role="dialog" aria-label="Privacidad y cookies" style={panel}>
      <strong>Tu privacidad en INNOVA</strong>
      <p>Usamos Google Analytics y Microsoft Clarity para entender cómo se usa la web y mejorarla. Estas herramientas pueden utilizar cookies y recopilar datos de navegación. Podés aceptar o rechazar la medición.</p>
      {details && <div style={{ maxHeight: '35vh', overflowY: 'auto' }}>
        <p>INNOVA utiliza los datos que nos proporcionás al contactarnos para responder consultas y gestionar nuestros servicios. Google Analytics mide visitas e interacciones; Microsoft Clarity puede registrar interacciones y generar mapas de calor y grabaciones de sesiones. Sus proveedores pueden procesar información fuera de Argentina.</p>
        <p>Podés solicitar acceso, rectificación o supresión de tus datos escribiendo a <a style={{color:'#ff8c9b'}} href="mailto:innovasolucionesdigitales@gmail.com">innovasolucionesdigitales@gmail.com</a>. También podés cambiar aquí tu elección de medición y eliminar las cookies desde tu navegador.</p>
        <p>Consultá las políticas de <a style={{color:'#ff8c9b'}} href="https://privacy.microsoft.com/es-es/privacystatement" target="_blank" rel="noreferrer">Microsoft</a> y <a style={{color:'#ff8c9b'}} href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">Google</a>.</p>
      </div>}
      <button style={button} type="button" onClick={() => choose(true)}>Aceptar medición</button>
      <button style={{...button, background:'#222'}} type="button" onClick={() => choose(false)}>Rechazar medición</button>
      <button style={{...button, background:'#222'}} type="button" onClick={() => setDetails(!details)}>{details ? 'Ver menos' : 'Más información'}</button>
    </section>}
  </>
}
