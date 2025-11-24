let result = document.getElementById('result');
let buttons = document.querySelectorAll('.buttons button');
buttons.forEach(button=> {
    button.addEventListener('click',function(){
        let value = this.textContent;
        if(value==='AC'){
            result.value ='';
        } else if (value ==='='){
            try{
                result.value=eval(result.value);
            } catch (error) {
                result.value='error';
            }
    
        }else if(value==='+/-'){
            result.value= -eval(result.value)
        }else{
            result.value+=value;
        }
    });
})