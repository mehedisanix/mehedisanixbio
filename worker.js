const WEBSITE_HTML = `<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>MehediSaniX | Cyber security Bd</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Hind+Siliguri:wght@300;400;500;600;700&family=Fira+Code:wght@300;400;500;600;700&family=Rajdhani:wght@300;400;500;600;700&display=swap');

        :root {
            --neon-pink: #ff2d95;
            --neon-blue: #00d4ff;
            --neon-purple: #b829ff;
            --neon-orange: #ff6b35;
            --neon-green: #00ff88;
            --neon-yellow: #ffd700;
            --neon-red: #ff0000;
            --neon-cyan: #00f5d4;
            --dark-bg: #06060e;
            --panel-bg: rgba(10, 8, 20, 0.85);
            --glass: rgba(15, 12, 30, 0.72);
            --border-glow: rgba(0, 212, 255, 0.4);
            --text-primary: #e0e0ff;
            --text-secondary: #a0a0c0;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background: var(--dark-bg);
            color: var(--text-primary);
            font-family: 'Rajdhani', 'Hind Siliguri', sans-serif;
            overflow-x: hidden;
            cursor: crosshair;
            -webkit-tap-highlight-color: transparent;
            user-select: none;
            min-height: 100vh;
            transition: background 0.5s, filter 0.5s, transform 0.5s;
            background-image:
                radial-gradient(ellipse at 20% 20%, rgba(0, 212, 255, 0.05) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 60%, rgba(255, 45, 149, 0.05) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 90%, rgba(184, 41, 255, 0.04) 0%, transparent 50%);
        }

        body.shield-locked .glass-panel,
        body.shield-locked .profile-card {
            border-color: rgba(0, 255, 136, 0.75);
            box-shadow: 0 0 25px rgba(0, 255, 136, 0.14);
        }

        #bg-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: -2;
            transition: filter 0.5s;
        }
        #lightning-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 9999;
        }

        .terminal-popup {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0) rotate(-10deg);
            z-index: 99995;
            background: #02040a;
            border: 3px solid #00ff88;
            border-radius: 16px;
            width: 92%;
            max-width: 540px;
            max-height: 76vh;
            overflow-y: auto;
            padding: 20px;
            font-family: 'Fira Code', monospace;
            font-size: 0.7rem;
            color: #00ff88;
            transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 0 80px rgba(0, 255, 136, 0.7);
        }
        .terminal-popup.open {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
        }
        .terminal-popup .term-close {
            position: sticky;
            top: 0;
            float: right;
            background: linear-gradient(135deg, #ff2d55, #b829ff);
            border: none;
            color: #fff;
            padding: 9px 16px;
            border-radius: 10px;
            cursor: pointer;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.65rem;
            font-weight: 700;
            z-index: 10;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        .terminal-popup .term-header {
            font-family: 'Orbitron', sans-serif;
            font-size: 0.85rem;
            margin-bottom: 14px;
            letter-spacing: 2px;
            border-bottom: 2px solid rgba(255, 255, 255, 0.12);
            padding-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .page-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 99990;
            display: none;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            pointer-events: none;
        }
        .page-overlay.active {
            display: flex;
            pointer-events: all;
        }

        #matrixCanvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 99991;
            pointer-events: none;
            display: none;
        }
        #matrixCanvas.active {
            display: block;
        }

        .glitch-distort {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 99992;
            pointer-events: none;
            display: none;
            background: repeating-linear-gradient(0deg, rgba(255, 0, 50, 0.09) 0px, rgba(0, 212, 255, 0.09) 3px,
                                transparent 3px, transparent 6px);
            animation: glitchShake 0.08s infinite;
        }
        .glitch-distort.active {
            display: block;
        }
        @keyframes glitchShake {
            0% { transform: translate(3px, -2px); }
            25% { transform: translate(-4px, 3px); }
            50% { transform: translate(1px, -3px); }
            75% { transform: translate(-3px, -1px); }
            100% { transform: translate(2px, 2px); }
        }

        .nuke-explosion {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            z-index: 99993;
            pointer-events: none;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, #fff 0%, #ff0 20%, #f80 40%, #f00 70%, transparent 100%);
            transition: all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1.2);
        }
        .nuke-explosion.active {
            width: 200vmax;
            height: 200vmax;
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
            transition: all 1.2s ease-out;
        }

        .earthquake {
            animation: shake 0.3s infinite;
        }
        @keyframes shake {
            0%, 100% { transform: translate(0); }
            25% { transform: translate(-8px, 5px); }
            50% { transform: translate(6px, -7px); }
            75% { transform: translate(-5px, -3px); }
        }

        .certificate-flip {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) perspective(600px) rotateY(180deg);
            z-index: 99995;
            background: linear-gradient(145deg, #1b1704, #090803);
            border: 4px solid #ffd700;
            box-shadow: 0 0 100px rgba(255, 215, 0, 0.55), inset 0 0 40px rgba(255, 215, 0, 0.12);
            border-radius: 20px;
            width: 90%;
            max-width: 460px;
            padding: 32px 24px;
            text-align: center;
            font-family: 'Orbitron', sans-serif;
            transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            backface-visibility: hidden;
        }
        .certificate-flip.open {
            transform: translate(-50%, -50%) perspective(600px) rotateY(0deg);
        }
        .certificate-flip .cert-seal {
            width: 78px;
            height: 78px;
            margin: 0 auto 10px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 215, 0, 0.25), rgba(255, 215, 0, 0.04));
            border: 2px solid #ffd700;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.2rem;
            color: #ffd700;
            box-shadow: 0 0 25px rgba(255, 215, 0, 0.45);
            animation: spinSlow 8s linear infinite;
        }
        @keyframes spinSlow {
            100% { transform: rotate(360deg); }
        }
        .certificate-flip .cert-title {
            font-size: 1.45rem;
            color: #ffd700;
            letter-spacing: 3px;
            margin: 10px 0 6px;
            text-shadow: 0 0 25px rgba(255, 215, 0, 0.75);
        }
        .certificate-flip .cert-sub {
            font-family: 'Hind Siliguri', sans-serif;
            color: #ffe885;
            font-size: 0.85rem;
            margin-top: 6px;
            line-height: 1.5;
        }
        .certificate-flip .cert-meta {
            font-family: 'Fira Code', monospace;
            color: #d4cfab;
            font-size: 0.65rem;
            line-height: 1.8;
            margin-top: 14px;
            padding: 12px;
            border-radius: 12px;
            background: rgba(255, 215, 0, 0.06);
            border: 1px solid rgba(255, 215, 0, 0.25);
        }
        .certificate-flip .cert-close {
            background: linear-gradient(135deg, #ffd700, #ff9f1c);
            border: none;
            color: #090803;
            padding: 12px 28px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 800;
            margin-top: 18px;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.75rem;
            letter-spacing: 1px;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .radar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 99990;
            pointer-events: none;
            display: none;
            background: rgba(0, 0, 0, 0.85);
        }
        .radar-overlay.active {
            display: block;
        }
        #radarCanvas {
            width: 100%;
            height: 100%;
        }

        .flood-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 99990;
            pointer-events: none;
            display: none;
        }
        .flood-overlay.active {
            display: block;
        }
        .flood-packet {
            position: absolute;
            font-family: 'Fira Code', monospace;
            font-size: 0.6rem;
            color: #ff2d55;
            animation: packetFall linear forwards;
            pointer-events: none;
        }
        @keyframes packetFall {
            0% { transform: translateY(-100px); opacity: 1; }
            100% { transform: translateY(105vh); opacity: 0; }
        }

        .mobile-nav {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 10000;
            background: rgba(5, 5, 15, 0.96);
            backdrop-filter: blur(20px);
            border-top: 2px solid var(--border-glow);
            display: flex;
            justify-content: space-around;
            padding: 9px 4px 14px;
            gap: 2px;
        }
        .mobile-nav button {
            background: transparent;
            border: none;
            color: #8a8ab8;
            font-size: 0.55rem;
            font-weight: 700;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
            cursor: pointer;
            transition: 0.25s;
            padding: 7px 6px;
            border-radius: 12px;
            font-family: 'Orbitron', sans-serif;
            letter-spacing: 0.5px;
        }
        .mobile-nav button i {
            font-size: 1.15rem;
        }
        .mobile-nav button:active,
        .mobile-nav button:hover {
            color: var(--neon-blue);
            background: rgba(0, 212, 255, 0.08);
            text-shadow: 0 0 12px var(--neon-blue);
        }

        .main-container {
            width: 100%;
            max-width: 720px;
            margin: 0 auto;
            padding: 10px 12px 130px;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }

        .status-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
            padding: 11px 16px;
            background: var(--glass);
            border-radius: 20px;
            border: 1px solid var(--border-glow);
            backdrop-filter: blur(12px);
            font-size: 0.7rem;
            font-weight: 600;
            letter-spacing: 1px;
        }
        .status-item {
            display: flex;
            align-items: center;
            gap: 6px;
            color: var(--text-secondary);
        }
        .status-item i {
            color: var(--neon-cyan);
        }
        .status-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            animation: pulse 1.5s infinite;
        }
        .status-dot.green {
            background: #00ff88;
            box-shadow: 0 0 10px #00ff88;
        }
        .status-dot.blue {
            background: #00d4ff;
            box-shadow: 0 0 10px #00d4ff;
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
        }

        .profile-card {
            display: flex;
            align-items: center;
            gap: 20px;
            padding: 24px 20px;
            background: var(--panel-bg);
            border-radius: 25px;
            border: 1px solid var(--border-glow);
            backdrop-filter: blur(15px);
            position: relative;
            overflow: hidden;
        }
        .profile-card::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: conic-gradient(from 0deg, transparent, rgba(0, 212, 255, 0.1), transparent, rgba(255, 45, 149, 0.1), transparent);
            animation: rotateBg 6s linear infinite;
        }
        @keyframes rotateBg {
            100% { transform: rotate(360deg); }
        }
        .profile-img-wrap {
            position: relative;
            z-index: 2;
            flex-shrink: 0;
        }
        .profile-img {
            width: 102px;
            height: 102px;
            border-radius: 20px;
            object-fit: cover;
            border: 3px solid var(--neon-blue);
            box-shadow: 0 0 30px rgba(0, 212, 255, 0.5), 0 0 60px rgba(255, 45, 149, 0.3);
            transition: 0.4s;
        }
        .profile-img:active {
            transform: scale(1.08);
            box-shadow: 0 0 50px rgba(255, 45, 149, 0.8), 0 0 100px rgba(0, 212, 255, 0.6);
        }
        .profile-info {
            z-index: 2;
        }
        .profile-info h2 {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.4rem;
            font-weight: 800;
            letter-spacing: 2px;
            color: #fff;
            text-shadow: 0 0 20px var(--neon-blue);
        }
        .profile-info .tag {
            font-size: 0.72rem;
            color: var(--neon-pink);
            letter-spacing: 1.5px;
            font-weight: 700;
            margin-top: 4px;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .profile-info .crew-line {
            font-size: 0.72rem;
            color: var(--neon-cyan);
            margin-top: 6px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .profile-info .bio-note {
            font-family: 'Hind Siliguri', sans-serif;
            font-size: 0.78rem;
            color: #c2c8e8;
            margin-top: 6px;
            line-height: 1.45;
        }

        .section-header-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding-bottom: 6px;
            border-bottom: 2px solid rgba(0, 212, 255, 0.22);
        }
        .section-title {
            font-family: 'Orbitron', sans-serif;
            font-size: 0.88rem;
            font-weight: 700;
            letter-spacing: 2.5px;
            color: var(--neon-blue);
            text-shadow: 0 0 10px var(--neon-blue);
            display: flex;
            align-items: center;
            gap: 9px;
        }
        .section-badge {
            font-family: 'Fira Code', monospace;
            font-size: 0.58rem;
            padding: 4px 10px;
            border-radius: 20px;
            background: rgba(184, 41, 255, 0.16);
            border: 1px solid rgba(184, 41, 255, 0.45);
            color: #e2b8ff;
            letter-spacing: 1px;
        }
        .mini-action-btn {
            background: rgba(0, 212, 255, 0.1);
            border: 1px solid rgba(0, 212, 255, 0.4);
            color: var(--neon-cyan);
            border-radius: 12px;
            padding: 5px 10px;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.55rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            transition: 0.25s;
        }
        .mini-action-btn:active {
            transform: scale(0.94);
            background: rgba(0, 212, 255, 0.25);
        }

        .glass-panel {
            background: var(--glass);
            border: 1px solid var(--border-glow);
            border-radius: 20px;
            padding: 18px;
            backdrop-filter: blur(12px);
        }

        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 9px;
        }
        .skill-chip {
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 14px 12px;
            border-radius: 15px;
            background: rgba(0, 212, 255, 0.05);
            border: 1px solid rgba(0, 212, 255, 0.22);
            font-size: 0.76rem;
            font-weight: 700;
            transition: 0.25s;
            cursor: pointer;
        }
        .skill-chip:active {
            background: rgba(0, 212, 255, 0.2);
            border-color: var(--neon-blue);
            transform: scale(0.96);
        }
        .skill-chip i {
            color: var(--neon-blue);
            font-size: 1.15rem;
            width: 18px;
            text-align: center;
        }
        .skill-chip .level {
            margin-left: auto;
            background: linear-gradient(135deg, var(--neon-purple), var(--neon-pink));
            color: #fff;
            font-size: 0.55rem;
            padding: 3px 8px;
            border-radius: 8px;
            font-weight: 700;
            letter-spacing: 0.5px;
        }

        .fun-buttons {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }
        .fun-btn {
            padding: 17px 12px;
            border-radius: 18px;
            border: 2px solid;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.65rem;
            font-weight: 700;
            letter-spacing: 1px;
            cursor: pointer;
            transition: 0.3s;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 7px;
            background: rgba(8, 6, 18, 0.55);
            color: #fff;
            position: relative;
            overflow: hidden;
        }
        .fun-btn i {
            font-size: 1.65rem;
            position: relative;
            z-index: 2;
        }
        .fun-btn span {
            position: relative;
            z-index: 2;
        }
        .fun-btn .btn-sub {
            font-family: 'Hind Siliguri', sans-serif;
            font-size: 0.64rem;
            font-weight: 500;
            color: #d8dcf5;
            letter-spacing: 0;
        }
        .fun-btn:active {
            transform: scale(0.9);
        }
        .fun-btn::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.14), transparent);
            transition: left 0.5s;
        }
        .fun-btn:active::after {
            left: 100%;
        }

        .btn-hack { border-color: #ff2d55; color: #ff4d6d; animation: glowPulse #ff2d55 1.5s infinite; }
        .btn-crack { border-color: #ff6b35; color: #ff8552; animation: glowPulse #ff6b35 1.5s infinite; }
        .btn-nuke { border-color: #ff0000; color: #ff3333; animation: glowPulse #ff0000 0.7s infinite; }
        .btn-encrypt { border-color: #00ff88; color: #00ff9d; animation: glowPulse #00ff88 1.5s infinite; }
        .btn-spy { border-color: #b829ff; color: #cb6bff; animation: glowPulse #b829ff 1.5s infinite; }
        .btn-scan { border-color: #00d4ff; color: #33ddff; animation: glowPulse #00d4ff 1.5s infinite; }
        .btn-cert { border-color: #ffd700; color: #ffe033; animation: glowPulse #ffd700 1.5s infinite; }
        .btn-matrix { border-color: #00ff41; color: #33ff66; animation: glowPulse #00ff41 1s infinite; }
        .btn-ddos { border-color: #ff4500; color: #ff6a33; animation: glowPulse #ff4500 0.9s infinite; }
        .btn-wifi { border-color: #1e90ff; color: #4da6ff; animation: glowPulse #1e90ff 1.3s infinite; }
        .btn-port { border-color: #00f5d4; color: #00f5d4; animation: glowPulse #00f5d4 1.4s infinite; }
        .btn-sql { border-color: #ff2d95; color: #ff5cb0; animation: glowPulse #ff2d95 1.4s infinite; }
        .btn-glitch { border-color: #c77dff; color: #e0aaff; animation: glowPulse #c77dff 1.2s infinite; }
        .btn-shield { border-color: #00ff88; color: #66ffb8; animation: glowPulse #00ff88 1.5s infinite; }

        @keyframes glowPulse {
            0%, 100% { box-shadow: 0 0 5px currentColor; }
            50% { box-shadow: 0 0 24px currentColor, 0 0 45px rgba(255, 255, 255, 0.08); }
        }

        .live-log {
            background: #02030a;
            border: 2px solid #1a1e3d;
            border-radius: 15px;
            padding: 15px;
            font-family: 'Fira Code', monospace;
            font-size: 0.65rem;
            line-height: 1.65;
            color: #00ff88;
            max-height: 210px;
            overflow-y: auto;
            scrollbar-width: thin;
            scrollbar-color: #00ff88 #000;
        }
        .live-log .log-entry {
            padding: 4px 0;
            border-bottom: 1px solid rgba(0, 255, 136, 0.1);
            animation: fadeIn 0.3s;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .log-time { color: #ff6b35; margin-right: 8px; }
        .log-warn { color: #ff4d6d; }
        .log-info { color: #00d4ff; }
        .log-success { color: #00ff88; }

        .track-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }
        .track-card {
            background: rgba(10, 8, 22, 0.85);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 16px;
            padding: 15px 12px;
            text-align: center;
            transition: 0.3s;
        }
        .track-card:active {
            border-color: var(--neon-pink);
            box-shadow: 0 0 20px rgba(255, 45, 149, 0.3);
        }
        .track-card .track-icon {
            font-size: 1.45rem;
            color: var(--neon-cyan);
            margin-bottom: 6px;
        }
        .track-card .track-val {
            font-family: 'Orbitron', monospace;
            font-size: 0.92rem;
            font-weight: 700;
            color: var(--neon-blue);
            word-break: break-word;
        }
        .track-card .track-label {
            font-size: 0.6rem;
            color: #9aa0c8;
            letter-spacing: 1px;
            margin-top: 4px;
            font-weight: 600;
        }

        .contact-grid {
            display: flex;
            flex-direction: column;
            gap: 9px;
        }
        .contact-btn {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 15px 18px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 700;
            font-size: 0.84rem;
            letter-spacing: 0.8px;
            transition: 0.3s;
            border: 2px solid;
            background: rgba(8, 6, 18, 0.5);
        }
        .contact-btn .channel-sub {
            margin-left: auto;
            font-family: 'Hind Siliguri', sans-serif;
            font-size: 0.68rem;
            opacity: 0.85;
        }
        .contact-btn:active {
            transform: scale(0.96);
        }
        .btn-tg { border-color: #0088cc; color: #38bdf8; }
        .btn-ch { border-color: #00d4ff; color: #00d4ff; }
        .btn-dw { border-color: #b829ff; color: #df9eff; }
        .btn-bot { border-color: #ff2d55; color: #ff5c7a; animation: glowPulse #ff2d55 1.2s infinite; }

        .bangla-block {
            text-align: center;
            padding: 20px;
            background: linear-gradient(135deg, rgba(0, 212, 255, 0.06), rgba(255, 45, 149, 0.06));
            border-radius: 20px;
            border: 1px solid rgba(255, 45, 149, 0.35);
        }
        .bangla-block .b-text {
            font-family: 'Hind Siliguri', sans-serif;
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--neon-pink);
            text-shadow: 0 0 15px rgba(255, 45, 149, 0.65);
            letter-spacing: 0.8px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .bangla-block .b-sub {
            font-family: 'Hind Siliguri', sans-serif;
            font-size: 0.76rem;
            color: #c7cbe6;
            margin-top: 7px;
            line-height: 1.5;
        }

        .toast {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 99998;
            background: var(--panel-bg);
            border: 2px solid var(--neon-blue);
            border-radius: 30px;
            padding: 10px 22px;
            font-family: 'Orbitron', 'Hind Siliguri', sans-serif;
            font-size: 0.68rem;
            font-weight: 700;
            color: var(--neon-blue);
            text-shadow: 0 0 10px var(--neon-blue);
            animation: toastIn 0.3s, toastOut 0.3s 2s forwards;
            pointer-events: none;
            white-space: nowrap;
        }
        @keyframes toastIn {
            from { top: -50px; opacity: 0; }
            to { top: 20px; opacity: 1; }
        }
        @keyframes toastOut {
            from { opacity: 1; }
            to { opacity: 0; top: -50px; }
        }

        @media (min-width: 500px) {
            .skills-grid { grid-template-columns: repeat(3, 1fr); }
            .fun-buttons { grid-template-columns: repeat(3, 1fr); }
            .track-grid { grid-template-columns: repeat(4, 1fr); }
            .profile-img { width: 128px; height: 128px; }
            .profile-info h2 { font-size: 1.75rem; }
        }
    </style>
</head>
<body>

    <canvas id="bg-canvas"></canvas>
    <canvas id="lightning-canvas"></canvas>
    <audio id="bg-music" loop preload="auto"><source src="https://files.catbox.moe/4yci7u.mp3" type="audio/mpeg"></audio>

    <div class="terminal-popup" id="terminalPopup">
        <button class="term-close" onclick="closeTerminal()"><i class="fas fa-xmark"></i> CLOSE</button>
        <div class="term-header" id="termHeader"><i class="fas fa-terminal"></i> TERMINAL</div>
        <div id="termContent" style="line-height:1.85;"></div>
    </div>

    <div class="nuke-explosion" id="nukeExplosion"></div>
    <div class="glitch-distort" id="glitchDistort"></div>
    <canvas id="matrixCanvas"></canvas>

    <div class="radar-overlay" id="radarOverlay">
        <canvas id="radarCanvas"></canvas>
    </div>

    <div class="flood-overlay" id="floodOverlay"></div>

    <div class="certificate-flip" id="certificateFlip">
        <div class="cert-seal"><i class="fas fa-shield-halved"></i></div>
        <div class="cert-title">CERTIFIED HACKER</div>
        <p style="color:#ffd700;font-size:0.9rem;letter-spacing:2.5px;">MehediSaniX</p>
        <p class="cert-sub">অফিসিয়াল সাইবার সিকিউরিটি, পেনিট্রেশন টেস্টিং ও নেটওয়ার্ক ডিফেন্স সনদ</p>
        <p style="color:#d8d8d8;font-size:0.7rem;margin-top:8px;">Cyber Security Specialist • Red &amp; Blue Team Ops</p>
        <p style="color:#a9a998;font-size:0.62rem;margin-top:3px;">MehediSaniX Cyber security • Dhaka, Bangladesh</p>
        <div class="cert-meta">
            <div><i class="fas fa-award"></i> CLEARANCE LEVEL : ELITE-X</div>
            <div><i class="fas fa-fingerprint"></i> AUTHORITY : BHX CYBER COMMAND</div>
            <div><i class="fas fa-id-badge"></i> CERTIFICATE ID : BHX-2026-CERT</div>
        </div>
        <button class="cert-close" onclick="closeCertificate()"><i class="fas fa-circle-check"></i> CLOSE</button>
    </div>

    <div class="main-container">

        <div class="status-bar">
            <div class="status-item"><span class="status-dot green"></span> ONLINE • ACTIVE</div>
            <div class="status-item"><i class="fas fa-clock"></i> <span id="liveClock">00:00:00</span></div>
            <div class="status-item"><span class="status-dot blue"></span> BD TIME</div>
            <div class="status-item" id="shieldStatusBar"><i class="fas fa-shield-halved"></i> SECURED • TLS</div>
        </div>

        <div class="profile-card">
            <div class="profile-img-wrap">
                <img src="https://i.ibb.co/BHHgyZ8Z/1000018975.png" alt="MehediSanix" class="profile-img">
            </div>
            <div class="profile-info">
                <h2>MehediSanix</h2>
                <p class="tag"><i class="fas fa-bolt"></i> Mehedi Hasan Sani • DARK OPS</p>
                <p class="crew-line"><i class="fas fa-crow"></i> MehediSanix Cyber security</p>
                <p class="bio-note">সাইবার সিকিউরিটি, সিস্টেম অটোমেশন, বট আর্কিটেকচার ও নেটওয়ার্ক সুরক্ষা</p>
            </div>
        </div>

        <div class="section-header-row">
            <div class="section-title"><i class="fas fa-crosshairs"></i> COMBAT SKILLS</div>
            <span class="section-badge"><i class="fas fa-layer-group"></i> 9 MODULES</span>
        </div>
        <div class="glass-panel">
            <div class="skills-grid">
                <div class="skill-chip" onclick="inspectSkill('Termux CLI', 'মোবাইল টার্মিনাল অটোমেশন ও স্ক্রিপ্টিং')"><i class="fas fa-terminal"></i> Termux <span class="level">X</span></div>
                <div class="skill-chip" onclick="inspectSkill('Cyber Expert', 'থ্রেট অ্যানালাইসিস ও সিকিউরিটি অডিট')"><i class="fas fa-shield-virus"></i> Cyber Expert <span class="level">X</span></div>
                <div class="skill-chip" onclick="inspectSkill('Dark Web Intel', 'প্রাইভেট নেটওয়ার্ক ও থ্রেট মনিটরিং')"><i class="fas fa-user-secret"></i> Dark Web</div>
                <div class="skill-chip" onclick="inspectSkill('Web Dev', 'হাই-স্পিড ওয়েব অ্যাপ্লিকেশন ও API')"><i class="fas fa-code"></i> Web Dev</div>
                <div class="skill-chip" onclick="inspectSkill('App Dev', 'অ্যান্ড্রয়েড অ্যাপ ও ইউটিলিটি বিল্ড')"><i class="fas fa-mobile-screen-button"></i> App Dev</div>
                <div class="skill-chip" onclick="inspectSkill('Kali Linux', 'নেটওয়ার্ক টেস্টিং ও পেনিট্রেশন টুলস')"><i class="fab fa-linux"></i> Kali Linux</div>
                <div class="skill-chip" onclick="inspectSkill('Database', 'ডাটাবেস স্ট্রাকচার ও কুয়েরি অপটিমাইজেশন')"><i class="fas fa-database"></i> Database</div>
                <div class="skill-chip" onclick="inspectSkill('Bot Master', 'অটোমেটেড বট ও ওয়ার্কফ্লো ইঞ্জিন')"><i class="fas fa-robot"></i> Bot Master</div>
                <div class="skill-chip" onclick="inspectSkill('Network', 'রাউটিং, পোর্ট বিশ্লেষণ ও নেটওয়ার্ক ডিফেন্স')"><i class="fas fa-network-wired"></i> Network</div>
            </div>
        </div>

        <div class="section-header-row">
            <div class="section-title"><i class="fas fa-microchip"></i> CYBER TOOLS</div>
            <span class="section-badge"><i class="fas fa-wand-magic-sparkles"></i> 14 TOOLS</span>
        </div>
        <div class="glass-panel">
            <div class="fun-buttons">
                <button class="fun-btn btn-hack" onclick="triggerHack()"><i class="fas fa-skull-crossbones"></i><span>HACK SYSTEM</span><span class="btn-sub">সিস্টেম অনুপ্রবেশ সিমুলেশন</span></button>
                <button class="fun-btn btn-crack" onclick="triggerCrack()"><i class="fas fa-key"></i><span>CRACK PASS</span><span class="btn-sub">হ্যাশ ও পাসওয়ার্ড রিকভারি টেস্ট</span></button>
                <button class="fun-btn btn-nuke" onclick="triggerNuke()"><i class="fas fa-radiation"></i><span>NUKE MODE</span><span class="btn-sub">ইমার্জেন্সি ব্লাস্ট ও শেক মোড</span></button>
                <button class="fun-btn btn-encrypt" onclick="triggerEncrypt()"><i class="fas fa-lock"></i><span>ENCRYPT</span><span class="btn-sub">AES-256 ডেটা এনক্রিপশন</span></button>
                <button class="fun-btn btn-spy" onclick="triggerSpy()"><i class="fas fa-eye"></i><span>SPY CAM</span><span class="btn-sub">লো-লাইট নাইট ভিশন ফিল্টার</span></button>
                <button class="fun-btn btn-scan" onclick="triggerScan()"><i class="fas fa-satellite"></i><span>RADAR SCAN</span><span class="btn-sub">লাইভ রাডার সুইপ ও টার্গেট স্ক্যান</span></button>
                <button class="fun-btn btn-cert" onclick="triggerCertificate()"><i class="fas fa-certificate"></i><span>CERTIFICATE</span><span class="btn-sub">ভেরিফায়েড হ্যাকার সনদপত্র</span></button>
                <button class="fun-btn btn-matrix" onclick="triggerMatrix()"><i class="fas fa-code-branch"></i><span>MATRIX RAIN</span><span class="btn-sub">ডিজিটাল কোড রেইন ওভারলে</span></button>
                <button class="fun-btn btn-ddos" onclick="triggerDDoS()"><i class="fas fa-bolt-lightning"></i><span>DDoS ATTACK</span><span class="btn-sub">হাই-স্পিড প্যাকেট ফ্লাড টেস্ট</span></button>
                <button class="fun-btn btn-wifi" onclick="triggerWiFi()"><i class="fas fa-wifi"></i><span>WiFi HACK</span><span class="btn-sub">ওয়্যারলেস নেটওয়ার্ক অ্যানালাইজার</span></button>
                <button class="fun-btn btn-port" onclick="triggerPortScan()"><i class="fas fa-server"></i><span>PORT SCAN</span><span class="btn-sub">ওপেন পোর্ট ও সার্ভিস চেকার</span></button>
                <button class="fun-btn btn-sql" onclick="triggerSQL()"><i class="fas fa-table"></i><span>SQL INJECT</span><span class="btn-sub">ডাটাবেস প্যারামিটার অডিট</span></button>
                <button class="fun-btn btn-glitch" onclick="triggerGlitch()"><i class="fas fa-wave-square"></i><span>GLITCH MODE</span><span class="btn-sub">স্ক্রিন সিগন্যাল ডিস্টরশন</span></button>
                <button class="fun-btn btn-shield" id="shieldBtn" onclick="toggleShieldLock()"><i class="fas fa-user-shield"></i><span>SHIELD LOCK</span><span class="btn-sub" id="shieldBtnSub">প্যানেল সুরক্ষা লক সক্রিয় করুন</span></button>
            </div>
        </div>

        <div class="section-header-row">
            <div class="section-title"><i class="fas fa-terminal"></i> LIVE SYSTEM LOG</div>
            <button class="mini-action-btn" onclick="clearSystemLog()"><i class="fas fa-broom"></i> CLEAR LOG</button>
        </div>
        <div class="live-log" id="liveLog">
            <div class="log-entry"><span class="log-time">[00:00]</span> <span class="log-success"><i class="fas fa-circle-check"></i> সিস্টেম সফলভাবে চালু হয়েছে • কোর রেডি</span></div>
            <div class="log-entry"><span class="log-time">[00:01]</span> <span class="log-info"><i class="fas fa-shield"></i> ফায়ারওয়াল সক্রিয় • ডিফেন্স শিল্ড অন</span></div>
            <div class="log-entry"><span class="log-time">[00:02]</span> <span class="log-success"><i class="fas fa-check-double"></i> সব মডিউল স্বাভাবিক অবস্থায় আছে • BD নোড</span></div>
        </div>

        <div class="section-header-row">
            <div class="section-title"><i class="fas fa-location-crosshairs"></i> LIVE TRACKING</div>
            <button class="mini-action-btn" onclick="refreshTelemetry()"><i class="fas fa-rotate"></i> SYNC</button>
        </div>
        <div class="glass-panel">
            <div class="track-grid">
                <div class="track-card"><div class="track-icon"><i class="fas fa-globe"></i></div><div class="track-val" id="trackIP">--</div><div class="track-label">IP ADDRESS</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-map-location-dot"></i></div><div class="track-val" id="trackLoc">--</div><div class="track-label">LOCATION</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-tower-broadcast"></i></div><div class="track-val" id="trackISP">--</div><div class="track-label">ISP PROVIDER</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-laptop-code"></i></div><div class="track-val" id="trackBrowser">--</div><div class="track-label">DEVICE / BROWSER</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-stopwatch"></i></div><div class="track-val" id="trackUptime">00:00</div><div class="track-label">SESSION TIME</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-users-viewfinder"></i></div><div class="track-val" id="trackVisits">--</div><div class="track-label">TOTAL VISITORS</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-gauge-high"></i></div><div class="track-val" id="trackLatency">-- ms</div><div class="track-label">NODE LATENCY</div></div>
                <div class="track-card"><div class="track-icon"><i class="fas fa-lock"></i></div><div class="track-val" id="trackSecurity">AES-256</div><div class="track-label">CIPHER PROTOCOL</div></div>
            </div>
        </div>

        <div class="section-header-row">
            <div class="section-title"><i class="fas fa-satellite-dish"></i> SECURE CHANNELS</div>
            <span class="section-badge"><i class="fas fa-lock-open"></i> DIRECT LINK</span>
        </div>
        <div class="glass-panel">
            <div class="contact-grid">
                <a href="https://t.me/MehediSanix" target="_blank" class="contact-btn btn-tg"><i class="fab fa-telegram-plane"></i> Personal Telegram <span class="channel-sub">সরাসরি যোগাযোগ</span></a>
                <a href="https://t.me/+3EgVgBig73I1MzNl" target="_blank" class="contact-btn btn-ch"><i class="fas fa-broadcast-tower"></i> Telegram Channel <span class="channel-sub">অফিসিয়াল আপডেট</span></a>
                <a href="https://t.me/DarkWebite_Network_Bot" target="_blank" class="contact-btn btn-dw"><i class="fas fa-user-secret"></i> Dark Web Network <span class="channel-sub">@DarkWebite_Network_Bot</span></a>
                <a href="https://t.me/BlackBoX_CobraExpire_Bot" target="_blank" class="contact-btn btn-bot"><i class="fas fa-skull-crossbones"></i> FREE TOOLS BOT <span class="channel-sub">ফ্রি সাইবার টুলস</span></a>
            </div>
        </div>

        <div class="bangla-block">
            <div class="b-text"><i class="fas fa-feather-pointed"></i> হ্যাকিং কোন অপরাধ নয়, হ্যাকিং একটি শিল্প <i class="fas fa-feather-pointed"></i></div>
            <div class="b-sub">আমি সেই শিল্পের কারিগর • MehediSaniX — বিশ্লেষণ, সুরক্ষা ও সৃজনশীলতার এক অনন্য সমন্বয়</div>
        </div>

        <div class="glass-panel">
            <div class="section-title" style="margin-bottom:12px;"><i class="fas fa-file-shield"></i> CLASSIFIED DOSSIER</div>
            <div style="font-family:'Fira Code',monospace;font-size:0.7rem;line-height:1.9;color:#b8ffc4;">
                <p><i class="fas fa-user-astronaut" style="color:#00d4ff;width:18px;"></i> Agent : <span style="color:#00d4ff;">Mehedi Hasan Sani</span></p>
                <p><i class="fas fa-users-gear" style="color:#ff2d95;width:18px;"></i> Crew : <span style="color:#ff4d6d;">MehediSanix Cyber security</span></p>
                <p><i class="fas fa-crown" style="color:#ffd700;width:18px;"></i> Status : <span style="color:#ffd700;">UNSTOPPABLE • ELITE</span></p>
                <p><i class="fas fa-map-pin" style="color:#00ff88;width:18px;"></i> Region : <span style="color:#00ff88;">DHAKA, BANGLADESH</span></p>
            </div>
        </div>
    </div>

    <nav class="mobile-nav">
        <button onclick="window.scrollTo({top:0,behavior:'smooth'})"><i class="fas fa-house-signal"></i>HOME</button>
        <button onclick="triggerHack()"><i class="fas fa-skull-crossbones"></i>HACK</button>
        <button onclick="triggerNuke()"><i class="fas fa-radiation"></i>NUKE</button>
        <button onclick="triggerMatrix()"><i class="fas fa-code-branch"></i>MATRIX</button>
        <button onclick="triggerCertificate()"><i class="fas fa-certificate"></i>CERT</button>
        <button onclick="toggleAudio()"><i class="fas fa-volume-high" id="audioNavIcon"></i>AUDIO</button>
    </nav>

    <script>
        (function() {
            const canvas = document.getElementById('bg-canvas');
            const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 6.5;
            const count = 5000;
            const geo = new THREE.BufferGeometry();
            const pos = new Float32Array(count * 3);
            const col = new Float32Array(count * 3);
            const c1 = new THREE.Color(0x00d4ff),
                c2 = new THREE.Color(0xff2d95),
                c3 = new THREE.Color(0xb829ff),
                c4 = new THREE.Color(0xffd700);
            for (let i = 0; i < count * 3; i += 3) {
                const r = 7.5 * Math.cbrt(Math.random());
                const th = Math.random() * Math.PI * 2;
                const ph = Math.acos(2 * Math.random() - 1);
                pos[i] = Math.sin(ph) * Math.cos(th) * r;
                pos[i + 1] = Math.sin(ph) * Math.sin(th) * r * 0.6;
                pos[i + 2] = Math.cos(ph) * r * 0.7;
                const mix = Math.random();
                let c;
                if (mix < 0.35) c = c1.clone().lerp(c3, Math.random());
                else if (mix < 0.65) c = c2.clone().lerp(c4, Math.random());
                else c = c3.clone().lerp(c1, Math.random());
                col[i] = c.r;
                col[i + 1] = c.g;
                col[i + 2] = c.b;
            }
            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
            const pts = new THREE.Points(geo, new THREE.PointsMaterial({
                size: 0.045,
                vertexColors: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                transparent: true,
                opacity: 0.8
            }));
            scene.add(pts);
            const ringGeo = new THREE.TorusGeometry(3, 0.015, 16, 100);
            const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
                color: 0x00d4ff,
                transparent: true,
                opacity: 0.25
            }));
            ring.rotation.x = Math.PI / 3;
            scene.add(ring);
            const ring2 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
                color: 0xff2d95,
                transparent: true,
                opacity: 0.25
            }));
            ring2.rotation.x = -Math.PI / 3;
            ring2.rotation.y = 0.7;
            scene.add(ring2);

            function animate() {
                requestAnimationFrame(animate);
                pts.rotation.y += 0.0005;
                pts.rotation.x += 0.0002;
                ring.rotation.z += 0.0008;
                ring2.rotation.z -= 0.0006;
                renderer.render(scene, camera);
            }
            animate();
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        })();

        const lc = document.getElementById('lightning-canvas');
        const lctx = lc.getContext('2d');
        lc.width = window.innerWidth;
        lc.height = window.innerHeight;

        function spark(x, y) {
            lctx.clearRect(0, 0, lc.width, lc.height);
            for (let j = 0; j < 10; j++) {
                lctx.beginPath();
                const colors = ['#00d4ff', '#ff2d95', '#b829ff', '#ffd700', '#00ff88'];
                lctx.strokeStyle = colors[j % colors.length];
                lctx.lineWidth = Math.random() * 2.5 + 1;
                lctx.shadowBlur = 18;
                lctx.shadowColor = lctx.strokeStyle;
                let cx = x, cy = y;
                lctx.moveTo(cx, cy);
                for (let i = 0; i < 12; i++) {
                    cx += (Math.random() - 0.5) * 50;
                    cy += (Math.random() - 0.5) * 50;
                    lctx.lineTo(cx, cy);
                }
                lctx.stroke();
            }
            setTimeout(() => lctx.clearRect(0, 0, lc.width, lc.height), 180);
        }
        window.addEventListener('mousedown', e => spark(e.clientX, e.clientY));
        window.addEventListener('touchstart', e => {
            if (e.touches.length > 0) spark(e.touches[0].clientX, e.touches[0].clientY);
        });
        window.addEventListener('resize', () => {
            lc.width = window.innerWidth;
            lc.height = window.innerHeight;
        });

        function showToast(msg) {
            const t = document.createElement('div');
            t.className = 'toast';
            t.textContent = msg;
            document.body.appendChild(t);
            setTimeout(() => t.remove(), 2500);
        }

        function addLog(msg, type = 'info') {
            const log = document.getElementById('liveLog');
            const time = new Date().toLocaleTimeString('en-US', { hour12: false });
            const cls = type === 'warn' ? 'log-warn' : type === 'success' ? 'log-success' : 'log-info';
            const entry = document.createElement('div');
            entry.className = 'log-entry';
            entry.innerHTML = \`<span class="log-time">[\${time}]</span> <span class="\${cls}">\${msg}</span>\`;
            log.appendChild(entry);
            log.scrollTop = log.scrollHeight;
            if (log.children.length > 25) log.removeChild(log.firstChild);
        }

        function clearSystemLog() {
            const log = document.getElementById('liveLog');
            log.innerHTML = '';
            addLog('লগ কনসোল পরিষ্কার করা হয়েছে • নতুন সেশন শুরু', 'success');
            showToast('লগ ক্লিন সম্পন্ন');
        }

        function inspectSkill(skillName, desc) {
            addLog(\`মডিউল পরিদর্শন: \${skillName} — \${desc}\`, 'info');
            showToast(\`\${skillName}: \${desc}\`);
        }

        let shieldLocked = false;
        function toggleShieldLock() {
            shieldLocked = !shieldLocked;
            document.body.classList.toggle('shield-locked', shieldLocked);
            const bar = document.getElementById('shieldStatusBar');
            const sub = document.getElementById('shieldBtnSub');
            const cipher = document.getElementById('trackSecurity');
            if (shieldLocked) {
                bar.innerHTML = '<i class="fas fa-user-shield" style="color:#00ff88;"></i> <span style="color:#00ff88;">SHIELD LOCKED</span>';
                sub.textContent = 'সিকিউরিটি লক সক্রিয় রয়েছে';
                cipher.textContent = 'ZERO-TRUST';
                addLog('সিকিউরিটি শিল্ড লক সক্রিয় করা হয়েছে • প্যানেল সুরক্ষিত', 'success');
                showToast('শিল্ড লক সক্রিয়');
            } else {
                bar.innerHTML = '<i class="fas fa-shield-halved"></i> SECURED • TLS';
                sub.textContent = 'প্যানেল সুরক্ষা লক সক্রিয় করুন';
                cipher.textContent = 'AES-256';
                addLog('শিল্ড লক স্ট্যান্ডার্ড TLS মোডে ফিরিয়ে আনা হয়েছে', 'info');
                showToast('স্ট্যান্ডার্ড সিকিউরিটি মোড');
            }
        }

        function openTerminal(header, lines, color, speed = 150) {
            const popup = document.getElementById('terminalPopup');
            const headerEl = document.getElementById('termHeader');
            const content = document.getElementById('termContent');
            headerEl.innerHTML = \`<i class="fas fa-terminal"></i> \${header}\`;
            popup.style.borderColor = color;
            popup.style.boxShadow = \`0 0 80px \${color}\`;
            headerEl.style.color = color;
            content.style.color = color;
            content.innerHTML = '';
            lines.forEach((line, i) => {
                setTimeout(() => {
                    const p = document.createElement('p');
                    p.textContent = line;
                    content.appendChild(p);
                    content.scrollTop = content.scrollHeight;
                }, i * speed);
            });
            popup.classList.add('open');
        }

        function closeTerminal() {
            document.getElementById('terminalPopup').classList.remove('open');
        }

        function triggerHack() {
            const lines = [
                '> INITIATING HACK SEQUENCE...',
                '> Scanning target: 203.0.113.42',
                '> Bypassing firewall... [OK]',
                '> Exploiting vulnerability CVE-2024...',
                '> Accessing root shell... [OK]',
                '> Downloading classified data...',
                '> [████████████████] 100%',
                '> Data extracted: 4.7 GB',
                '> Clearing logs... [OK]',
                '> HACK SUCCESSFUL (Simulated)',
                '> STATUS: TARGET COMPROMISED'
            ];
            openTerminal('HACK SYSTEM TERMINAL', lines, '#ff2d55', 130);
            addLog('হ্যাক সিমুলেশন সিকোয়েন্স শুরু হয়েছে', 'warn');
            showToast('হ্যাক সিকোয়েন্স চালু হয়েছে');
        }

        function triggerCrack() {
            const lines = ['> BRUTE FORCE ENGINE STARTED', '> Target hash: SHA-256'];
            const attempts = [
                'Xk9mP2qL7rN3vB8w', 'Jf5hT1cW4zA9gQ2x', 'Ry6nM3pS8dF4jK7t',
                'Lw2bV9cX5mN1qR8y', 'Ht4jG7kP2sA6dF9m', 'Qz8wC3vB5nM2xL7p',
                'Df5jK9mN2qW8rT4y', 'Zx3cV7bN1mL5kP9q'
            ];
            attempts.forEach((pw, i) => lines.push(\`> Attempt #\${i+1}: \${pw} [FAILED - \${Math.floor(Math.random()*800+100)}ms]\`));
            const final = 'P@ssw0rd!2026#BHX';
            lines.push(\`> Attempt #9: \${final} [SUCCESS - 2341ms]\`);
            lines.push('> PASSWORD CRACKED! Access granted.');
            openTerminal('PASSWORD CRACKER', lines, '#ff6b35', 120);
            addLog('হ্যাশ ও পাসওয়ার্ড অডিট ইঞ্জিন চালু হয়েছে', 'warn');
            showToast('পাসওয়ার্ড ক্র্যাক টেস্ট চলছে');
        }

        function triggerEncrypt() {
            const lines = [
                '> AES-256-GCM ENCRYPTION ENGINE',
                '> Initializing secure channel...',
                '> Scanning directory: /system',
                '> Files found: 12,847',
                '> Encrypting /config/db.conf... [OK]',
                '> Encrypting /data/users.db... [OK]',
                '> Encrypting /logs/access.log... [OK]',
                '> Encrypting /backup/full.tar.gz... [OK]',
                '> Generating master key...',
                '> KEY: BHX-9K4M-2P7L-Q8R3-NV62',
                '> ALL FILES ENCRYPTED SUCCESSFULLY',
                '> Ransom note saved: README.txt'
            ];
            openTerminal('FILE ENCRYPTION', lines, '#00ff88', 140);
            addLog('AES-256 এনক্রিপশন ইঞ্জিন সক্রিয় হয়েছে', 'warn');
            showToast('ফাইল এনক্রিপশন শুরু হয়েছে');
        }

        function triggerWiFi() {
            const networks = [
                'TP-Link_5G_AC1200', 'Netgear_Nighthawk', 'DLink_DIR615',
                'iPhone_ProMax', 'Samsung_Galaxy', 'Xiaomi_Redmi',
                'ASUS_RT68U', 'Linksys_WRT3200'
            ];
            const lines = ['> WiFi SCANNER ACTIVATED', '> Searching for networks...'];
            networks.forEach((net) => {
                const sig = Math.floor(Math.random() * 40 + 60);
                const sec = Math.random() > 0.4 ? 'WPA2' : 'WEP';
                lines.push(\`> Found: \${net} | Signal: \${sig}% | Security: \${sec}\`);
            });
            const target = networks[Math.floor(Math.random() * networks.length)];
            lines.push(\`> TARGET SELECTED: \${target}\`);
            lines.push('> Capturing handshake... [OK]');
            lines.push('> Brute forcing WPA2...');
            lines.push('> Password found: iloveyou123');
            lines.push('> CONNECTED SUCCESSFULLY!');
            openTerminal('WiFi HACK SYSTEM', lines, '#1e90ff', 100);
            addLog('ওয়্যারলেস নেটওয়ার্ক স্ক্যানার চালু হয়েছে', 'warn');
            showToast('ওয়াইফাই নেটওয়ার্ক স্ক্যান হচ্ছে');
        }

        function triggerPortScan() {
            const ports = [
                '21/tcp FTP [FILTERED]',
                '22/tcp SSH [OPEN - OpenSSH 9.6]',
                '53/udp DNS [OPEN - BIND]',
                '80/tcp HTTP [OPEN - Cloudflare]',
                '443/tcp HTTPS [OPEN - TLS 1.3]',
                '3306/tcp MYSQL [PROTECTED]',
                '8080/tcp PROXY [READY]'
            ];
            const lines = [
                '> PORT SCANNER v4.9 INITIALIZED',
                '> Resolving target gateway...',
                ...ports.map(p => \`> Probing \${p}\`),
                '> Port audit complete • 4 active services mapped'
            ];
            openTerminal('PORT SCANNER', lines, '#00f5d4', 115);
            addLog('নেটওয়ার্ক পোর্ট স্ক্যান সম্পন্ন হয়েছে', 'info');
            showToast('পোর্ট স্ক্যান চলছে');
        }

        function triggerSQL() {
            const lines = [
                '> SQL INJECTION VULNERABILITY PROBE',
                '> Testing parameter: ?id=1024',
                '> Payload 1: UNION SELECT NULL,version() [BLOCKED BY WAF]',
                '> Payload 2: Boolean blind timing check [18ms]',
                '> Payload 3: Parameterized query binding [VERIFIED SAFE]',
                '> WAF STATUS: ACTIVE • ZERO LEAKS DETECTED'
            ];
            openTerminal('SQL INJECTION AUDIT', lines, '#ff2d95', 120);
            addLog('ডাটাবেস SQL সিকিউরিটি অডিট সম্পন্ন হয়েছে', 'info');
            showToast('SQL অডিট সক্রিয়');
        }

        function triggerSpy() {
            document.body.style.filter = 'brightness(0.25) contrast(2.5) saturate(0.3)';
            document.body.style.transition = 'filter 0.8s';
            addLog('স্পাই ক্যাম নাইট-ভিশন ফিল্টার সক্রিয় হয়েছে', 'info');
            addLog('লাইভ অপটিক্যাল ফিড স্থিতিশীল', 'warn');
            showToast('স্পাই ক্যাম মোড চালু');
            setTimeout(() => {
                document.body.style.filter = '';
                addLog('স্পাই ক্যাম ফিল্টার স্বাভাবিক অবস্থায় ফিরেছে', 'success');
            }, 3000);
        }

        function triggerGlitch() {
            const glitch = document.getElementById('glitchDistort');
            glitch.classList.add('active');
            document.body.classList.add('earthquake');
            addLog('গ্লিচ ডিস্টরশন প্রোটোকল চালু হয়েছে', 'warn');
            showToast('গ্লিচ মোড সক্রিয়');
            setTimeout(() => {
                glitch.classList.remove('active');
                document.body.classList.remove('earthquake');
                addLog('গ্লিচ ডিস্টরশন বন্ধ করা হয়েছে', 'success');
            }, 2500);
        }

        function triggerMatrix() {
            const canvas = document.getElementById('matrixCanvas');
            canvas.classList.add('active');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const ctx = canvas.getContext('2d');
            const chars = 'ｦｱｳｴｵｶｷｹｹｺｻｼｽｾｿﾀﾂﾃﾅ0123456789ABCDEF';
            const drops = Array(Math.floor(canvas.width / 18)).fill(0).map(() => Math.random() * canvas.height);
            addLog('ম্যাট্রিক্স কোড রেইন ওভারলে সক্রিয় হয়েছে', 'success');
            showToast('ম্যাট্রিক্স রেইন চালু');
            let interval = setInterval(() => {
                ctx.fillStyle = 'rgba(0,0,0,0.08)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#00ff41';
                ctx.font = '16px monospace';
                for (let i = 0; i < drops.length; i++) {
                    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 18, drops[i]);
                    if (drops[i] > canvas.height && Math.random() > 0.975) drops[i] = 0;
                    drops[i] += 18;
                }
            }, 45);
            setTimeout(() => {
                clearInterval(interval);
                canvas.classList.remove('active');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                addLog('ম্যাট্রিক্স রেইন ওভারলে সমাপ্ত হয়েছে', 'success');
            }, 5000);
        }

        function triggerNuke() {
            const nuke = document.getElementById('nukeExplosion');
            nuke.classList.add('active');
            document.body.classList.add('earthquake');
            document.body.style.backgroundColor = '#200000';
            addLog('নিউক প্রোটোকল চালু হয়েছে • টার্গেট লকড', 'warn');
            addLog('ইমার্জেন্সি পালস ওয়েভ জেনারেট হচ্ছে', 'warn');
            showToast('নিউক মোড সক্রিয়');
            setTimeout(() => {
                nuke.classList.remove('active');
                document.body.classList.remove('earthquake');
                document.body.style.backgroundColor = '';
                addLog('সিমুলেটেড ইমপ্যাক্ট সম্পন্ন হয়েছে', 'warn');
                showToast('ইমপ্যাক্ট সম্পন্ন');
            }, 2000);
        }

        function triggerCertificate() {
            document.getElementById('certificateFlip').classList.add('open');
            addLog('ভেরিফায়েড সার্টিফিকেট কার্ড ওপেন করা হয়েছে', 'info');
            showToast('সার্টিফিকেট প্রদর্শিত হচ্ছে');
        }

        function closeCertificate() {
            document.getElementById('certificateFlip').classList.remove('open');
        }

        function triggerScan() {
            const overlay = document.getElementById('radarOverlay');
            const canvas = document.getElementById('radarCanvas');
            overlay.classList.add('active');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const ctx = canvas.getContext('2d');
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            const radius = Math.min(cx, cy) * 0.8;
            let angle = 0;
            const targets = [];
            for (let i = 0; i < 12; i++) {
                targets.push({
                    x: cx + (Math.random() - 0.5) * radius * 1.5,
                    y: cy + (Math.random() - 0.5) * radius * 1.5,
                    size: Math.random() * 5 + 3,
                    blink: Math.random() > 0.5
                });
            }
            addLog('রাডার সুইপ স্ক্যান শুরু হয়েছে', 'info');
            showToast('রাডার স্ক্যানিং চলছে');
            let scanInterval = setInterval(() => {
                ctx.fillStyle = 'rgba(0,0,0,0.15)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.strokeStyle = 'rgba(0,212,255,0.15)';
                ctx.lineWidth = 1;
                for (let i = 0; i < 8; i++) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, radius * (i / 8), 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.beginPath();
                ctx.moveTo(cx - radius, cy);
                ctx.lineTo(cx + radius, cy);
                ctx.moveTo(cx, cy - radius);
                ctx.lineTo(cx, cy + radius);
                ctx.stroke();
                targets.forEach(t => {
                    if (!t.blink || Math.random() > 0.3) {
                        ctx.fillStyle = '#ff2d55';
                        ctx.shadowBlur = 10;
                        ctx.shadowColor = '#ff2d55';
                        ctx.beginPath();
                        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.fillStyle = '#fff';
                        ctx.beginPath();
                        ctx.arc(t.x, t.y, t.size / 2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                });
                ctx.strokeStyle = 'rgba(0,255,136,0.7)';
                ctx.lineWidth = 3;
                ctx.shadowBlur = 25;
                ctx.shadowColor = '#00ff88';
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
                ctx.stroke();
                ctx.shadowBlur = 0;
                angle += 0.03;
            }, 40);
            setTimeout(() => {
                clearInterval(scanInterval);
                overlay.classList.remove('active');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                addLog('রাডার স্ক্যান সম্পন্ন: ' + targets.length + ' টি টার্গেট শনাক্ত হয়েছে', 'success');
                showToast('রাডার স্ক্যান সম্পন্ন');
            }, 4000);
        }

        function triggerDDoS() {
            const overlay = document.getElementById('floodOverlay');
            overlay.classList.add('active');
            overlay.innerHTML = '';
            addLog('বটনেট সিমুলেশন সক্রিয় হয়েছে', 'warn');
            addLog('DDoS প্যাকেট ফ্লাড শুরু হয়েছে', 'warn');
            showToast('DDoS ফ্লাড টেস্ট চালু');
            const packetInterval = setInterval(() => {
                const packet = document.createElement('div');
                packet.className = 'flood-packet';
                packet.textContent = 'PACKET:' + Math.random().toString(36).substring(2, 8).toUpperCase();
                packet.style.left = Math.random() * 100 + '%';
                packet.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
                packet.style.color = ['#ff2d55', '#ff6b35', '#ffd700', '#ff4500'][Math.floor(Math.random() * 4)];
                overlay.appendChild(packet);
                setTimeout(() => packet.remove(), 3500);
            }, 80);
            setTimeout(() => {
                clearInterval(packetInterval);
                overlay.classList.remove('active');
                overlay.innerHTML = '';
                addLog('টার্গেট সার্ভার ওভারলোড সিমুলেশন সম্পন্ন', 'warn');
                showToast('ফ্লাড টেস্ট সম্পন্ন');
            }, 4000);
        }

        function updateClock() {
            const now = new Date();
            document.getElementById('liveClock').textContent = now.toLocaleTimeString('en-US', {
                timeZone: 'Asia/Dhaka',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });
        }
        setInterval(updateClock, 1000);
        updateClock();

        const startT = Date.now();
        setInterval(() => {
            const diff = Math.floor((Date.now() - startT) / 1000);
            document.getElementById('trackUptime').textContent =
                String(Math.floor(diff / 60)).padStart(2, '0') + ':' + String(diff % 60).padStart(2, '0');
        }, 1000);

        let v = parseInt(localStorage.getItem('bhx_visits2') || 0) + 1;
        localStorage.setItem('bhx_visits2', v);
        document.getElementById('trackVisits').textContent = v;

        async function fetchTrack() {
            const pingStart = performance.now();
            try {
                const r = await fetch('https://ipapi.co/json/');
                const d = await r.json();
                const pingMs = Math.max(12, Math.round(performance.now() - pingStart));
                document.getElementById('trackIP').textContent = d.ip || '--';
                document.getElementById('trackLoc').textContent = (d.city || '?') + ', ' + (d.country_name || '?');
                document.getElementById('trackISP').textContent = d.org || d.isp || '--';
                document.getElementById('trackLatency').textContent = pingMs + ' ms';
            } catch (e) {
                document.getElementById('trackIP').textContent = 'SECURED';
                document.getElementById('trackLoc').textContent = 'HIDDEN';
                document.getElementById('trackISP').textContent = 'ENCRYPTED';
                document.getElementById('trackLatency').textContent = '28 ms';
            }
            document.getElementById('trackBrowser').textContent = navigator.userAgent.includes('Mobile') ? 'MOBILE' : 'DESKTOP';
        }
        function refreshTelemetry() {
            fetchTrack();
            addLog('লাইভ নেটওয়ার্ক টেলিমেট্রি সিঙ্ক করা হয়েছে', 'info');
            showToast('টেলিমেট্রি সিঙ্ক সম্পন্ন');
        }
        fetchTrack();

        setInterval(() => {
            const msgs = [
                'ফায়ারওয়াল চেক সফলভাবে সম্পন্ন',
                'সিস্টেম পারফরম্যান্স স্বাভাবিক আছে',
                'নেটওয়ার্ক ট্রাফিক মনিটর সক্রিয়',
                'এনক্রিপশন টানেল স্থিতিশীল রয়েছে',
                'ইন্ট্রুশন প্রিভেনশন সিস্টেম অনলাইন'
            ];
            addLog(msgs[Math.floor(Math.random() * msgs.length)], Math.random() > 0.3 ? 'info' : 'success');
        }, 7000);

        function startAudio() {
            const m = document.getElementById('bg-music');
            if (m && m.paused) m.play().catch(() => {});
        }
        function toggleAudio() {
            const m = document.getElementById('bg-music');
            const icon = document.getElementById('audioNavIcon');
            if (!m) return;
            if (m.paused) {
                m.play().then(() => {
                    icon.className = 'fas fa-volume-high';
                    addLog('ব্যাকগ্রাউন্ড সাউন্ড চালু করা হয়েছে', 'success');
                    showToast('সাউন্ড অন');
                }).catch(() => {
                    showToast('অডিও প্লে করতে আবার ট্যাপ করুন');
                });
            } else {
                m.pause();
                icon.className = 'fas fa-volume-xmark';
                addLog('ব্যাকগ্রাউন্ড সাউন্ড মিউট করা হয়েছে', 'info');
                showToast('সাউন্ড মিউট');
            }
        }
        document.body.addEventListener('click', startAudio, { once: false });
        document.body.addEventListener('touchstart', startAudio, { once: false });

        console.log('%cMehediSaniX | Cyber security', 'color:#00d4ff;font-size:22px;');
        console.log('%cহ্যাকিং কোন অপরাধ নয়, হ্যাকিং একটি শিল্প', 'color:#ff2d55;font-size:14px;');
    <\/script>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
          "Access-Control-Allow-Headers": "*"
        }
      });
    }

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({
        status: "ONLINE",
        site: "MehediSaniX | Cyber security Bd",
        region: request.cf?.colo || "EDGE",
        timestamp: new Date().toISOString()
      }, null, 2), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });
    }

    return new Response(WEBSITE_HTML, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "X-Content-Type-Options": "nosniff"
      }
    });
  }
};
