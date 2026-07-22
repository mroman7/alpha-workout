// User Interface controller
const UIController = (() => {
    // html DOM elements 
    const elements = {
        subNav: document.querySelector('.subnav'),
        subMenu: document.querySelector('.submenu'),
        signupBtn: document.querySelector('.signup__btn'),
        signupSubmit: document.getElementById('signup_submit'),
        popupDialog: document.querySelector('.popup__container'),
        modelWindow: document.querySelector('.popup'),
        closeBtn: document.querySelector('.close_btn'),
        submitContact: document.getElementById('contactSubmit'),
        contactusform: document.forms['contactForm'],
        signupForm: document.forms['signup_form'],
        formSubmitMsg: document.querySelector('.form-submit-message')
    };

    // global values
    const global = {
        plan: ''
    };

    //popup object 
    const model = new Object();
    model.signup = (pricingPlan) => {  
        //let markup = ``;      
       // elements.popupDialog.insertAdjacentHTML('beforeend', markup);
        const select = document.getElementById("pricPlanList");
        for (let i = 0; i <= select.options.length; i++) {
            if (select.options[i].value == pricingPlan) {
                select.selectedIndex = i;
            }
        }                
    };

    const formValidate = new Object();
    //empty field validator
    formValidate.empty = fld => {
        if (fld.length < 1 || fld == '' || fld == null || fld == undefined) {
            return 'Empty Field Detected.';
        }
        else {
            return 'ok';
        }
    };
    // name validator 
    formValidate.name = namefld => {
        let checkEmpt = formValidate.empty(namefld);
        if (checkEmpt == 'ok') {
            let namePatt = /^[A-Z]+[A-za-z\s]+$/;
            if (!namePatt.test(namefld)) {
                return 'wrong username';
            } else {
                return 'ok';
            }
        }
        else {
            return checkEmpt;
        }
    };
    // email validator
    formValidate.email = emailfld => {
        let checkEmpt = formValidate.empty(emailfld);
        if (checkEmpt == 'ok') {
            let emailPatt = /^([a-z]|[A-Z])+[0-9]*\@{1}[\w]+\.{1}([a-z]|[A-Z])+$/;
            if (!emailPatt.test(emailfld)) {
                return 'invalid Email Address';
            }
            else {
                return 'ok';
            }
        }
        else {
            return checkEmpt;
        }
    };
    // password validator
    formValidate.password = passwordfld => {
        let checkEmpt = formValidate.empty(passwordfld);
        if (checkEmpt == 'ok') {
            let passPatt = /^(?=.*?[a-z])(?=.*?[A-Z])(?=.*?[0-9]).{8,30}$/;
            if (!passPatt.test(passwordfld)) {
                return 'Password must be 8 to 30 charaters and include uppercase, lowercase, digits and any special character';
            }
            else {
                return 'ok';
            }
        }
        else {
            return checkEmpt;
        }
    };
    
    // pricing plan drop down list validator
    // formValidate.pricingPlan = pricingfld => {
    // };

    // subject validator
    formValidate.subject = subjectfld => {
        let checkEmpt = formValidate.empty(subjectfld);
        if (checkEmpt == 'ok') {
            return checkEmpt;
        }
        else {
            return checkEmpt;
        }
    };
    // message validator
    formValidate.message = messagefld => {
        let checkEmpt = formValidate.empty(messagefld);
        if (checkEmpt == 'ok') {
            return checkEmpt;
        }
        else {
            return checkEmpt;
        }
    };

    return {
        DOMStr: elements,
        globalStorage: global,
        modelWindow: model,
        validateform: formValidate
    };

})();


// init
((UICtrl) => {    

    let toggleSubNav = e => {
        let id;
        id = e.target.parentElement;
        UICtrl.DOMStr.subMenu.classList.toggle('show');
        UICtrl.DOMStr.subMenu.classList.toggle('hide');
    };

    let signupModel = e => {
        const dataModel = e.target.dataset.model;
        const pricingPlan = e.target.dataset.plan;
        UICtrl.globalStorage.plan = pricingPlan;
        if (dataModel == 'signupModel') {
            UICtrl.DOMStr.popupDialog.classList.remove('hide');
            UICtrl.DOMStr.popupDialog.classList.add('show');
            UICtrl.modelWindow.signup(UICtrl.globalStorage.plan);                            
        }
    };

    let closeModelWindow = (e) => {
        const closeID = e.target.dataset.closeicon;
        let parentEl = e.target.parentNode.parentNode;
        let modelEl = e.target.parentNode;
        //console.log(modelEl);
        //console.log(parentEl);
        if (closeID === 'close-btn') {
            //parentEl.removeChild(modelEl);
            UICtrl.DOMStr.popupDialog.classList.remove('show');
            UICtrl.DOMStr.popupDialog.classList.add('hide');
        }
    };
    // used to display error messages 
    const displayErrMsg = (fieldMsg, id) => {
        let mesgMarkup = `<span>Error: ${fieldMsg} </span>`;
        let insertDiv = document.getElementById(id);
        insertDiv.innerHTML = '';
        insertDiv.insertAdjacentHTML('afterbegin',mesgMarkup);
    };

    const resetfld = id => {
        document.getElementById(id).innerHTML = '';
    };

    const getID = el => {
        let parEl = el.parentElement;
        return parEl.lastElementChild.id;
    };
    
    let signupFormValidation = () => {
        let name,email,password,namefld,emailfld,passwordfld, errorColor = '#8c0000';
        namefld = UICtrl.DOMStr.signupForm['fullname'];
        emailfld = UICtrl.DOMStr.signupForm['email'];
        passwordfld = UICtrl.DOMStr.signupForm['password'];
        
        // name fields value 
        name = namefld.value;
        email = emailfld.value;
        password = passwordfld.value;
        
        // this gives anser here now display error in UI

        if (UICtrl.validateform.name(name) == 'ok' 
            && UICtrl.validateform.email(email) == 'ok' 
            && UICtrl.validateform.password(password) == 'ok'             
        ) {            
            let fldsArr = [namefld, emailfld, passwordfld];
            fldsArr.forEach(cur => {
                let id = getID(cur);
                resetfld(id);
                cur.style.border = 'none';
            });

            const successMsgMarkup = `
                <div class="alert alert-success alert-dismissible">
                    <span><b>Success!</b> Form Submit Successfully.</span> 
                    <button type="button" class="close" data-dismiss="alert">&times;</button>
                </div>
            `;
            UICtrl.DOMStr.formSubmitMsg.innerHTML = '';
            UICtrl.DOMStr.formSubmitMsg.insertAdjacentHTML('afterbegin',successMsgMarkup);
        }
        else {
            const WarningMsgMarkup = `
                <div class="alert alert-warning alert-dismissible">
                    <span><b>Warning!</b> Please Fill all Required fields and submit again.</span> 
                    <button type="button" class="close" data-dismiss="alert">&times;</button>
                </div>
            `;
            UICtrl.DOMStr.formSubmitMsg.innerHTML = '';
            UICtrl.DOMStr.formSubmitMsg.insertAdjacentHTML('afterbegin',WarningMsgMarkup);

            if(UICtrl.validateform.name(name) != 'ok'){                
                let ID = getID(namefld);
                namefld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.name(name), ID);
            }else{
                let ID = getID(namefld);
                namefld.style.border = 'none';
                resetfld(ID);
            }
            if(UICtrl.validateform.email(email) != 'ok'){                
                let ID = getID(emailfld);
                emailfld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.email(email), ID);
            }else{
                let ID = getID(emailfld);
                emailfld.style.border = 'none';
                resetfld(ID);
            }
            if(UICtrl.validateform.password(password) != 'ok'){                
                let ID = getID(passwordfld);
                passwordfld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.password(password), ID);
            }else{
                let ID = getID(passwordfld);
                passwordfld.style.border = 'none';
                resetfld(ID);
            }
            
        }
    };

    // event handlers
    UICtrl.DOMStr.subNav.addEventListener('click', toggleSubNav);
    window.addEventListener('click',signupModel);
    window.addEventListener('click', closeModelWindow);
    UICtrl.DOMStr.signupSubmit.addEventListener('click', signupFormValidation);
    // Validation for Contact us Form
    UICtrl.DOMStr.submitContact.addEventListener('click', e => {
        // list of all fields 
        let name,email,subject,message,namefld,emailfld,subjectfld,messagefld, errorColor = '#8c0000';
        namefld = UICtrl.DOMStr.contactusform["fullname"];
        emailfld = UICtrl.DOMStr.contactusform["email"];
        subjectfld = UICtrl.DOMStr.contactusform["subject"];
        messagefld = UICtrl.DOMStr.contactusform["message"];        
        // name fields value 
        name = namefld.value;
        email = emailfld.value;
        subject = subjectfld.value;
        message = messagefld.value;
        
        if (UICtrl.validateform.name(name) == 'ok' 
            && UICtrl.validateform.email(email) == 'ok' 
            && UICtrl.validateform.subject(subject) == 'ok' 
            && UICtrl.validateform.message(message) == 'ok' 
        ) {
            
            let fldsArr = [namefld, emailfld, subjectfld, messagefld];
            fldsArr.forEach(cur => {
                let id = getID(cur);
                resetfld(id);
                cur.style.border = 'none';
            });

        }
        else {
            if(UICtrl.validateform.name(name) != 'ok'){                
                let ID = getID(namefld);
                namefld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.name(name), ID);
            }else{
                let ID = getID(namefld);
                namefld.style.border = 'none';
                resetfld(ID);
            }
            if(UICtrl.validateform.email(email) != 'ok'){                
                let ID = getID(emailfld);
                emailfld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.email(email), ID);
            }else{
                let ID = getID(emailfld);
                emailfld.style.border = 'none';
                resetfld(ID);
            }
            if(UICtrl.validateform.subject(subject) != 'ok'){                
                let ID = getID(subjectfld);
                subjectfld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.subject(subject), ID);
            }else{
                let ID = getID(subjectfld);
                subjectfld.style.border = 'none';
                resetfld(ID);
            }
            if(UICtrl.validateform.message(message) != 'ok'){                
                let ID = getID(messagefld);
                messagefld.style.border = `1px solid ${errorColor}`;
                displayErrMsg(UICtrl.validateform.message(message), ID);
            }else{
                let ID = getID(messagefld);
                messagefld.style.border = 'none';
                resetfld(ID);
            }
        }
    });
    
    // AOS Scroll animate initialized
    AOS.init();

})(UIController);
