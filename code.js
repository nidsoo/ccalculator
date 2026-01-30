const Display = document.getElementById('display')

function appendToDisplay(value){
    Display.value += value
}


function calculateResult(){
    try{
       Display.value = eval(Display.value)

    }
    catch(error){
        Display.value = "Error"
    }
}

function deleteDispaly(){
    Display.value = Display.value.slice(0,-1)  
}

function ClearAllDisplay(){
    Display.value  = ''
}

