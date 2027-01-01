//Setup
const canvas = document.getElementById('myCanvas');
canvas.height = canvas.width;
const ctx = canvas.getContext('2d');
const editor = document.getElementById('editor');
ctx.strokeStyle = 'rgb(0, 0, 0)';
ctx.strokeWidth = 5;
const pixSize = canvas.width / 15;

//Comp
let A = 0;
let B = 0;
let PC = 0;
let PG = 0;
let Reg = new Uint8Array(4);
let Out = 0;
let NA = 0;//0 = +, 1 = -
let NB = 0;
let All = Array.from({ length: 19 }, () => new Uint8Array(16));

//Read
let curInst = 0;
let curPage = 0;

//Comp Functions
const counter = function(){
    let a = All[PG][PC];
    PC ++;
    if(PC >= 16){
        PC = 0;
        PG ++;
        if(PG >= 10){
            PG = 0;
        }
    }
    Reg[0] = PC;
    Reg[1] = PG;
    return a;
}
const opCode = function(op){
    if(op === 1) {
        let next = counter();
        if(next == 15){ next += Out; }
        All[next][counter()] = A;
    }else if(op === 2){
        let next = counter();
        if(next == 15){ next += Out; }
        A = All[next][counter()];
    }else if(op === 3){
        PG = A;
    }else if(op === 4){
        A &= B;
    }else if(op === 5){
        A |= B;
    }else if(op === 6){
        NA ^= 1;
    }else if(op === 7){
        let a = A;
        A = B;
        B = a;
        a = NA;
        NA = NB;
        NB = a;
    }else if(op === 8){
        let a = (NA * 2) - 1;
        let b = (NB * 2) - 1;
        A = A * (1 - NA * 2) + B * (1 - NB * 2);
        if(A < 0){
            NA = 1;
            A *= -1;
        }
        A = A & 0xF;
    }else if(op === 9){
        if(NA === 0){ A++; }
        else {
            if(A == 0){
                NA = 0;
                A = 1;
            }
            else {
                A -= 1;
            }
        }
    }else if(op === 10 && B === 0){
        PC = A;
    }else if(op === 11 && B !== 0){
        PC = A;
    }else if(op === 12){
        A = Reg[counter()];
    }else if(op === 13){
        Reg[counter()] = A;
    }else if(op === 14){
        A = counter();
    }else if(op === 15){
        Out++;
        if(Out === 4){ Out = 0; }
    }
}

//Comp Graphics
const clear = function(){
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
const out = function(n){
    for(let i = 0; i < 4; i++){
        ctx.beginPath();
        ctx.moveTo(All[15 + n][i * 4] * pixSize, All[15 + n][i * 4 + 1] * pixSize);
        ctx.lineTo(All[15 + n][i * 4 + 2] * pixSize, All[15 + n][i * 4 + 3] * pixSize);
        ctx.stroke();
    }
}

//Read Functions
const counterR = function(){
    curInst ++;
    if(curInst === 16){
        curInst = 0;
        curPage++;
        if(curPage === 10){
            curPage = 0;
        }
    }
};
const commands = {
    add() {
        All[curPage][curInst] = 8;
        counterR();
    },
    inc() {
        All[curPage][curInst] = 9;
        counterR();
    },
    jeq() {
        All[curPage][curInst] = 10;
        counterR();
    },
    jnt() {
        All[curPage][curInst] = 11;
        counterR();
    },
    and() {
        All[curPage][curInst] = 4;
        counterR();
    },
    ior() {
        All[curPage][curInst] = 5;
        counterR();
    },
    neg() {
        All[curPage][curInst] = 6;
        counterR();
    },
    swp() {
        All[curPage][curInst] = 7;
        counterR();
    },
    nul() {
        All[curPage][curInst] = 0;
        counterR();
    },
    pga() {
        All[curPage][curInst] = 3;
        counterR();
    },
    out() {
        All[curPage][curInst] = 15;
        counterR();
    }
};
const loneWords = new Map([
    ['add', () => commands.add()],
    ['inc', () => commands.inc()],
    ['jeq', () => commands.jeq()],
    ['jnt', () => commands.jnt()],
    ['and', () => commands.and()],
    ['ior', () => commands.ior()],
    ['neg', () => commands.neg()],
    ['swp', () => commands.swp()],
    ['nul', () => commands.nul()],
    ['pga', () => commands.pga()],
    ['out', () => commands.out()]
])
const deCode = function(text){
    running = false;
    PC = 0;
    PG = 0;
    curInst = 0;
    curPage = 0;

    const code = text.replace(/\r?\n/g, " ").toLowerCase().split(";");
    for(let i = 0; i < code.length; i++){
        let curLine = code[i].trim().split(" ");
        switch(true){
            case loneWords.has(curLine[0]):
                loneWords.get(curLine[0])();
                break;
            case curLine[0] === "ram" && !isNaN(curLine[1]) && !isNaN(curLine[2]) && curLine[3] === "=" && curLine[4] === "a":
                All[curPage][curInst] = 1;
                counterR();
                All[curPage][curInst] = curLine[1];
                counterR();
                All[curPage][curInst] = curLine[2];
                counterR();
                break;
            case curLine[0] === "a" && curLine[1] === "=":
                switch(curLine[2]) {
                    case "ram":
                        if (!isNaN(curLine[3]) && !isNaN(curLine[4])){
                            All[curPage][curInst] = 2;
                            counterR();
                            All[curPage][curInst] = curLine[3];
                            counterR();
                            All[curPage][curInst] = curLine[4];
                            counterR();
                        }
                        break;
                    case "reg":
                        if (!isNaN(curLine[3])){
                            All[curPage][curInst] = 12;
                            counterR();
                            All[curPage][curInst] = curLine[3];
                            counterR();
                        }
                        break;
                    default:
                        All[curPage][curInst] = 14;
                        counterR();
                        All[curPage][curInst] = curLine[2];
                        counterR();
                }
                break;
            case curLine[0] === "pg" && curLine[1] === "=" && curLine[2] === "a":
                All[curPage][curInst] = 3;
                counterR();
                break;
            case curLine[0] === "reg" && !isNaN(curLine[1]) && curLine[2] === "=" && curLine[3] === "a":
                All[curPage][curInst] = 13;
                counterR();
                All[curPage][curInst] = curLine[1];
                counterR();
        }
    }
    running = true;
    run();
}

//Run
let running = false;
let reset = 0;
let code = 0;
const run = function(){
    while(code != 1 && reset <= 16){
        code = counter();
        opCode(code);
        reset++;
    }
    clear();
    out(0);
    out(1);
    out(2);
    out(3);
    reset = 0;
    code = 0;
    if(running == true){
        requestAnimationFrame(run);
    }
}
const stop = function(){
    running = false;
}
