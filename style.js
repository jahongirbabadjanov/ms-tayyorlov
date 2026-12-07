* {
  box-sizing: border-box;
}
:root {
  --navy: #061956;
  --blue: #0755d8;
  --gold: #ffc928;
  --white: #fff;
}
html,
body {
  margin: 0;
  min-height: 100%;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
  color: #fff;
  background: #06164f;
}
body {
  overflow-x: hidden;
  background: radial-gradient(
      ellipse at 50% 32%,
      rgba(40, 111, 255, 0.75),
      transparent 38%
    ),
    radial-gradient(
      ellipse at 15% 5%,
      rgba(255, 71, 154, 0.18),
      transparent 25%
    ),
    linear-gradient(180deg, #020d3b 0%, #07317c 45%, #dbeaff 100%);
  min-height: 100vh;
}
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.34;
  background-image: radial-gradient(#fff 1px, transparent 1.5px),
    radial-gradient(#b9e5ff 1px, transparent 1.5px);
  background-size: 46px 46px, 73px 73px;
  background-position: 0 0, 21px 17px;
  animation: twinkle 4s ease-in-out infinite alternate;
}
#snow,
#fireworks {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
#snow {
  z-index: 5;
}
#fireworks {
  z-index: 1;
}
.app-shell {
  position: relative;
  z-index: 2;
  width: min(100%, 560px);
  margin: auto;
  padding: 18px 18px 22px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.topbar {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 100px;
  position: relative;
  z-index: 2;
}
.avatar {
  width: 94px;
  height: 94px;
  border: 4px solid white;
  border-radius: 50%;
  background: linear-gradient(145deg, #1b7cff, #0642cf);
  box-shadow: 0 5px 0 #e9b92a, 0 0 24px #67b8ff;
  display: grid;
  place-items: center;
  font-size: 39px;
  font-weight: 900;
  position: relative;
  flex: none;
}
.santa-hat {
  position: absolute;
  width: 65px;
  height: 24px;
  background: #f32635;
  border-radius: 80% 10% 10% 10%;
  top: -7px;
  left: -3px;
  transform: rotate(-17deg);
  border-bottom: 7px solid #fff;
  filter: drop-shadow(0 2px 2px #3338);
}
.greeting {
  font-size: 20px;
  line-height: 1.08;
  text-shadow: 0 2px 8px #00113c;
}
.greeting strong {
  display: block;
  font-size: clamp(23px, 6vw, 34px);
  margin-top: 5px;
}
.verified {
  display: inline-grid;
  place-items: center;
  background: var(--gold);
  color: #10204d;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  font-size: 15px;
  vertical-align: middle;
}
.brand {
  margin-left: auto;
  background: var(--gold);
  color: #090d24;
  font-weight: 1000;
  font-size: 24px;
  padding: 15px 20px;
  border-radius: 24px;
  box-shadow: 0 5px 0 #d89d00;
  transform: rotate(3deg);
}
.countdown-wrap {
  align-self: flex-end;
  text-align: center;
  position: relative;
  z-index: 3;
  margin: 0 0 -4px;
}
.countdown-title {
  font-weight: 900;
  color: #ffe47a;
  letter-spacing: 1px;
  margin-bottom: 8px;
  text-shadow: 0 2px 7px #000;
}
.countdown {
  display: flex;
  gap: 7px;
}
.countdown div {
  width: 70px;
  padding: 8px 4px 7px;
  border: 2px solid var(--gold);
  border-radius: 22px;
  background: linear-gradient(145deg, #142d75dd, #061346ef);
  box-shadow: 0 0 16px #ffcf5a55;
  display: flex;
  flex-direction: column;
}
.countdown strong {
  font-size: 29px;
}
.countdown span {
  font-size: 14px;
  color: #fff0bd;
}
.winter-scene {
  height: 230px;
  position: relative;
  margin: 0 -18px -10px;
  overflow: hidden;
  background: linear-gradient(180deg, #07154f00, #1c62b7aa 75%, #eaf5ff 100%);
}
.moon-glow {
  position: absolute;
  width: 170px;
  height: 170px;
  right: 12%;
  top: 5px;
  border-radius: 50%;
  background: #7bd5ff22;
  filter: blur(12px);
}
.distant-city {
  position: absolute;
  bottom: 42px;
  width: 100%;
  text-align: center;
  color: #ffe5a1;
  font-size: 38px;
  letter-spacing: 6px;
  text-shadow: 0 0 16px #ffb63e;
}
.cabin {
  position: absolute;
  left: 5%;
  bottom: 28px;
  width: 42%;
  height: 95px;
  background: repeating-linear-gradient(
    0deg,
    #713711 0 12px,
    #9c5722 13px 18px
  );
  border: 5px solid #633014;
  border-radius: 12px;
  box-shadow: 0 8px 20px #00113c;
}
.roof {
  position: absolute;
  left: -10px;
  right: -10px;
  top: -42px;
  height: 60px;
  background: linear-gradient(160deg, #fff, #b9d8ff);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  filter: drop-shadow(0 4px 4px #00113c);
}
.window {
  position: absolute;
  top: 25px;
  width: 29px;
  height: 31px;
  background: #ffd36b;
  border: 5px solid #6b3210;
  box-shadow: 0 0 20px #ffcf59;
}
.w1 {
  left: 15px;
}
.w2 {
  right: 15px;
}
.door {
  position: absolute;
  bottom: 0;
  left: 45%;
  width: 30px;
  height: 49px;
  background: #43200f;
  border: 3px solid #a86a2d;
  border-radius: 8px 8px 0 0;
}
.lamp {
  position: absolute;
  left: 48%;
  bottom: 28px;
  font-size: 36px;
  filter: drop-shadow(0 0 15px #ffca52);
  animation: glow 2s infinite alternate;
}
.snowman {
  position: absolute;
  right: 8%;
  bottom: 26px;
  font-size: 68px;
  filter: drop-shadow(0 5px 8px #00113c);
}
.main-tree {
  position: absolute;
  right: 27%;
  bottom: 20px;
  font-size: 74px;
  filter: drop-shadow(0 0 15px #ffe76c);
  animation: sway 4s ease-in-out infinite;
}
.main-tree .star {
  position: absolute;
  top: -22px;
  left: 28px;
  color: #ffe34e;
  font-size: 29px;
  animation: glow 1.4s infinite alternate;
}
.tree-lights {
  position: absolute;
  top: 36px;
  left: 8px;
  font-size: 12px;
  color: #ffdf52;
  text-shadow: 0 0 9px #ffdf52;
  animation: twinkle 1s infinite alternate;
}
.snow-ground {
  position: absolute;
  bottom: -20px;
  left: -5%;
  width: 110%;
  height: 48px;
  background: linear-gradient(#fff, #c8e0ff);
  border-radius: 50% 50% 0 0;
}
.pine-left {
  position: absolute;
  left: -14px;
  bottom: 37px;
  font-size: 56px;
  opacity: 0.8;
}
.result-card {
  position: relative;
  overflow: hidden;
  border: 2px solid #e7b941;
  border-radius: 34px;
  background: radial-gradient(ellipse at 75% 25%, #174ba5, #071957 65%);
  box-shadow: 0 12px 30px #00134477, inset 0 0 25px #4c8fff55;
  padding: 22px 20px 28px;
  min-height: 365px;
  z-index: 2;
}
.result-heading {
  font-size: 23px;
  font-weight: 800;
  position: relative;
  z-index: 2;
}
.result-heading span {
  color: #fff;
  font-size: 26px;
  margin-left: 7px;
}
.score-row {
  display: flex;
  align-items: center;
  gap: 15px;
  position: relative;
  min-height: 126px;
}
.score {
  font-size: clamp(86px, 24vw, 116px);
  font-weight: 1000;
  line-height: 1;
  letter-spacing: -6px;
  text-shadow: 0 4px 15px #00113c;
}
.grade {
  background: linear-gradient(145deg, #ffdf43, #ffb900);
  color: #241900;
  font-size: 38px;
  font-weight: 1000;
  padding: 12px 20px;
  border-radius: 30px;
  box-shadow: 0 5px 0 #bd8200;
}
.card-tree {
  position: absolute;
  right: -4px;
  top: -10px;
  font-size: 86px;
  filter: drop-shadow(0 0 12px #ffda54);
  animation: sway 4s ease-in-out infinite;
}
.card-tree small {
  display: block;
  font-size: 25px;
  margin-top: -17px;
}
.exam-name {
  font-size: clamp(17px, 4.5vw, 23px);
  font-weight: 800;
  margin: 6px 0 19px;
  position: relative;
  z-index: 2;
}
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
  position: relative;
  z-index: 2;
}
.stats div {
  min-height: 82px;
  border-radius: 24px;
  padding: 15px 10px;
  background: linear-gradient(145deg, #2865c9dd, #17418fdd);
  border: 1px solid #6daaff88;
  box-shadow: inset 0 0 20px #8bc6ff33;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.stats strong {
  font-size: clamp(20px, 5.5vw, 28px);
  white-space: nowrap;
}
.stats span {
  font-size: 15px;
  margin-top: 3px;
}
.stats em {
  font-style: normal;
  background: #20c77a;
  border-radius: 50%;
  padding: 0 6px;
}
.card-snow {
  position: absolute;
  left: -5%;
  width: 110%;
  height: 23px;
  background: linear-gradient(#fff, #c9e1ff);
  border-radius: 50%;
}
.top-snow {
  top: -17px;
}
.bottom-snow {
  bottom: -17px;
}
.bottom-nav {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3px;
  background: #fff;
  border-radius: 32px;
  padding: 9px 7px;
  box-shadow: 0 10px 28px #2461c766;
  margin-top: 8px;
}
.nav-item {
  border: 0;
  background: transparent;
  color: #0b2467;
  border-radius: 24px;
  padding: 9px 2px 7px;
  font-weight: 750;
  font-size: clamp(11px, 3vw, 14px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex-direction: column;
  min-width: 0;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}
.nav-item span {
  font-size: 26px;
  line-height: 1.1;
  color: #0755d8;
  font-weight: 900;
}
.nav-item.active {
  background: #e4efff;
  color: #0755d8;
  transform: translateY(-3px);
}
.nav-item:active {
  transform: scale(0.94);
}
.footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #071b5d;
  font-weight: 900;
  font-size: clamp(15px, 4.4vw, 22px);
  padding: 4px 0 0;
}
.footer span {
  height: 2px;
  background: #071b5d;
  flex: 1;
}
.footer a {
  color: #071b5d;
  text-decoration: none;
  white-space: nowrap;
}
.toast {
  position: fixed;
  left: 50%;
  bottom: 22px;
  transform: translate(-50%, 20px);
  opacity: 0;
  background: #071b5d;
  color: #fff;
  padding: 11px 18px;
  border-radius: 22px;
  box-shadow: 0 5px 20px #0005;
  transition: 0.25s;
  z-index: 10;
  font-size: 14px;
  white-space: nowrap;
}
.toast.show {
  opacity: 1;
  transform: translate(-50%, 0);
}
@keyframes twinkle {
  from {
    opacity: 0.35;
  }
  to {
    opacity: 0.9;
  }
}
@keyframes glow {
  from {
    filter: brightness(0.9);
    transform: scale(0.98);
  }
  to {
    filter: brightness(1.4);
    transform: scale(1.06);
  }
}
@keyframes sway {
  0%,
  100% {
    transform: rotate(-2deg);
  }
  50% {
    transform: rotate(2deg);
  }
}
@media (min-width: 500px) {
  .app-shell {
    padding-top: 24px;
  }
  .winter-scene {
    height: 270px;
  }
  .result-card {
    min-height: 400px;
    padding: 26px;
  }
  .stats div {
    min-height: 94px;
  }
}
@media (max-width: 360px) {
  .app-shell {
    padding-left: 12px;
    padding-right: 12px;
  }
  .avatar {
    width: 78px;
    height: 78px;
  }
  .greeting {
    font-size: 17px;
  }
  .greeting strong {
    font-size: 23px;
  }
  .brand {
    padding: 12px 15px;
  }
  .winter-scene {
    margin-left: -12px;
    margin-right: -12px;
  }
  .result-card {
    padding: 19px 14px 25px;
  }
  .stats {
    gap: 5px;
  }
  .stats div {
    padding: 10px 4px;
  }
  .nav-item span {
    font-size: 23px;
  }
                                    }
