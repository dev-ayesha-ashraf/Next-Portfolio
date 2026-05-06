export default function ComingSoon() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #fff 60%, #A53DFF 100%)',
      color: '#000',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative blurred circle */}
      <div style={{
        position: 'absolute',
        top: '-120px',
        right: '-120px',
        width: '300px',
        height: '300px',
        background: '#A53DFF',
        opacity: 0.15,
        borderRadius: '50%',
        filter: 'blur(40px)',
        zIndex: 0,
      }} />
      <div style={{
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem',
        borderRadius: '2rem',
        background: 'rgba(255,255,255,0.85)',
        boxShadow: '0 8px 32px 0 rgba(165,61,255,0.15)',
        maxWidth: '90vw',
      }}>
        <img
          src="./icon.png"
          alt="Logo"
          style={{
            width: '90px',
            height: '90px',
            // borderRadius: '20px',
            // marginBottom: '1.5rem',
            // boxShadow: '0 4px 24px 0 #A53DFF44',
            // background: '#fff',
            // objectFit: 'cover',
          }}
        />
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 800,
          color: '#A53DFF',
          marginBottom: '0.5rem',
          letterSpacing: '2px',
          textShadow: '0 2px 12px #A53DFF33',
        }}>
          Coming Soon
        </h1>
        <p style={{
          fontSize: '1.3rem',
          color: '#222',
          marginBottom: '2.5rem',
          textAlign: 'center',
          maxWidth: '400px',
        }}>
          We are working hard to launch something amazing for you. Stay tuned!
        </p>
        <div style={{
          width: '90px',
          height: '10px',
          borderRadius: '5px',
          background: 'linear-gradient(90deg, #A53DFF 60%, #000 100%)',
          animation: 'pulse 1.5s infinite alternate',
          marginBottom: '1.5rem',
        }} className="coming-soon-pulse" />
        <span style={{
          color: '#A53DFF',
          fontWeight: 600,
          fontSize: '1.1rem',
          letterSpacing: '1px',
        }}>
          Portfolio by Ayesha
        </span>
      </div>
      <style>{`
        .coming-soon-pulse {
          animation: pulse 1.5s infinite alternate;
        }
        @keyframes pulse {
          0% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
