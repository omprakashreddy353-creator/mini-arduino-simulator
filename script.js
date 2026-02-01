const pins = [2,3,4,5,6,7,8,9,10,11,12,13];

let lab = {
  board:false,
  led:false,
  button:false,
  running:false,
  ledPin:10,
  btnPin:2,
  pressed:false
};

function addBoard() {
  workspace.board = true;
  let b = document.getElementById("boardArea");
  b.style.display = "block";
  b.innerText = "Arduino Uno";
  redraw();
}

function addLED() {
  workspace.led = true;
  let l = document.getElementById("ledArea");
  l.className="part";
  l.innerText = "LED";
  redraw();
}

function addButton() {
  workspace.button = true;
  let bt = document.getElementById("buttonArea");
  bt.className="part";
  bt.innerText = "Push Button";
  redraw();
}

function redraw() {
  if(lab.led && lab.button) {
    document.getElementById("connections").innerText =
      "LED -> D" + lab.ledPin + " | Button -> D" + lab.btnPin;
  }

  refreshSelectors();
  updateCode();
}

function refreshSelectors() {
  let ledSel = document.getElementById("ledSelect");
  let btnSel = document.getElementById("btnSelect");

  ledSel.innerHTML="";
  btnSel.innerHTML="";

  pins.forEach(function(p){
    if(p !== lab.btnPin) {
      let o=document.createElement("option");
      o.value=p; o.text="D"+p;
      if(p===lab.ledPin) o.selected=true;
      ledSel.appendChild(o);
    }
  });

  pins.forEach(function(p){
    if(p !== lab.ledPin) {
      let o=document.createElement("option");
      o.value=p; o.text="D"+p;
      if(p===lab.btnPin) o.selected=true;
      btnSel.appendChild(o);
    }
  });
}

function changeLedPin() {
  lab.ledPin = Number(document.getElementById("ledSelect").value);
  redraw();
}

function changeBtnPin() {
  lab.btnPin = Number(document.getElementById("btnSelect").value);
  redraw();
}

function updateCode() {
  let code =
"int ledPin = " + lab.ledPin + ";\n" +
"int buttonPin = " + lab.btnPin + ";\n\n" +
"void setup() {\n" +
"  pinMode(ledPin, OUTPUT);\n" +
"  pinMode(buttonPin, INPUT);\n" +
"}\n\n" +
"void loop() {\n" +
"  int s = digitalRead(buttonPin);\n" +
"  digitalWrite(ledPin, s);\n" +
"}";

  document.getElementById("codeBox").innerText = code;
}

function toggleCode() {
  let box=document.getElementById("codeBox");
  box.style.display = box.style.display==="none"?"block":"none";
}

function startSim() {
  workspace.running=true;
  document.getElementById("statusText").innerText = "Simulation Running";
}

function stopSim() {
  workspace.running=false;
  workspace.pressed=false;
  paintLed(false);
  document.getElementById("statusText").innerText = "Simulation Stopped";
}

function press() {
  if(!workspace.running) return;
  workspace.pressed = !workspace.pressed;
  paintLed(workspace.pressed);
}

function release() {
  lab.pressed=false;
  paintLed(false);
}

function paintLed(on) {
  const led = document.getElementById("ledLamp");
  if(!led) return;
  if(on) {
    led.style.background = "red";
    led.style.boxShadow = "0 0 20px red";
  } else {
    led.style.background = "gray";
    led.style.boxShadow = "none";
  }
}


redraw();


