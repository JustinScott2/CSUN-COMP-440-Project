//Text Lines that need to be remembered across states
let errorText = "Error: no matching state";

//userInput is an object that holds the user input for later use
let userInput = {
    username: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
};

let listItemInput = {
    title: '',
    description: '',
    price: '',
    //Other qualifiers are automatically assigned
}
//const bcrypt = require('bcrypt');
// #region functions-tools
//performs math operation on NNNpx format strings by unpacking the int, performing the operation, and repacking it.
function pxStringHandler(pxVal, operation) {
    const numVal = parseInt(pxVal, 10);
    let result = operation(numVal);
    return result + 'px';
}
//#endregion

//I left all the states from BG
const styles = {
    appShell: {
        minHeight: '100vh',
        maxHeight: '99%',
        maxWidth: '99%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        boxSizing: 'border-box',
        width: '100%',
    },

    // #region items first used in the control panel
    //style for control panel element, which holds and spaces other items
    optionsPanel: {
        width: '100%',
        maxWidth: '99%',
        minHeight: '20%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '12px',
        marginBottom: '5px',
    },

    //style for the settings buttion
    settingsButton: {
        width: "80px",
        get height() { return this.width; },
        get minWidth() { return this.width; },
        get minHeight() { return this.width; },
        padding: '10px',
        fontSize: '1rem',
        marginLeft: 'auto',
        marginTop: '10px'
    },

    settingsWrapper: {
        position: 'relative',
        marginLeft: 'auto',
    },

    menuStyle: {
        position: 'absolute',  
        top: '100%',
        left: 0,
        zIndex: 10,           
        width: '80px',
        boxSizing: 'border-box',
        margin: 0,
        padding: 0,
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    },

    itemStyle: {
        width: '100%',
        boxSizing: 'border-box',
        padding: '8px 8px',
        cursor: 'pointer',
        display: 'block',
    },

    //style for the back button
    backButton: {
        width: "80px",
        get height() { return this.width; },
        get minWidth() { return this.width; },
        get minHeight() { return this.width; },
        marginTop: '10px',
        padding: '10px',
        fontSize: '1rem',
    },
    // #endregion
    
    //#region styles for menu panel elements
    
    //The following are also used elsewhere:
    //menu panel is also used in question panel
    //title is used for the text of the question being asked
    //rowbutton is used for the buttions that represent the possible answers

    //style for the element that holds the menu options.
    menuPanel: {
        width: '100%',
        maxWidth: '99%',
        height: '50%',
        maxHeight: '49%',
        marginTop: '0%',
        paddingTop: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginBottom: 'auto',
    },

    //style for the big text of the title
    title: {
        alignSelf: 'center',
        fontSize: '7rem',
        marginTop: '0px',
        marginBottom: '0px',
    },

    //style for the tagline
    subtitle: {
        alignSelf: 'center',
        fontSize: '2rem',
        marginTop: '0px',
        marginBottom: '0px',
    },

    //style for the button that plays the game
    playButton: {
        width: "400px",
        get height() { return pxStringHandler(this.width, (val) => val / 4); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '3.5rem',
    },

    //style for the two buttons underneath the play button
    rowButton: {
        width: "195px",
        get height() { return pxStringHandler(this.width, (val) => val/2 + 2); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '1.5rem',
    },
    // #endregion

    //#region styles for the asking question screen
    //styles for question panel elements
        gridButton: {
        width: "345px",
        get height() { return pxStringHandler(this.width, (val) => val / 2 + 2); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '1.5rem',
    },

    //styles for streak panel elements, ie the streak text at the bottom of the screen
    StreakPanel: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 16px',
        gap: '12px',
        width: '75%',
        margin: '0 auto 5px',
        flexDirection: 'row',
    },
    //#endregion

    questionTypeButton: {
        width: "600px",
        get height() { return pxStringHandler(this.width, (val) => val / 4); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '3.5rem',
    },
};

//This object represents an enum for the different program states.
const State = {
    menu: 0,
    login: 1,
    userPage: 2,
    createAccount: 3,
    listItem: 4, //list new item
    viewItems: 5,
    viewItem: 6,
    viewYourItem: 7,
    updateItemPrice: 8,
    deleteItem: 9,
    addCatToItem: 10,
    removeCatFromItem: 11,
    purchaseItem: 12,
    reviewItem: 13,
    failurePage: 14 //page in event of any type of error when viewing other pages
}

//#region item functions
    //due to the 4 pregen products
    let itemIDCounter = 4;

    function getNextItemID() {
        itemIDCounter++;
        return itemIDCounter;
    }
//#endregion

//form is the funtion that index actually runs
function Form() {

    //creates the activeindex variable for controlling the states for the single page
    const [activeIndex, setActiveIndex] = React.useState(State.menu);
    function SAIBasedOnItemOwnerShip(buttonID){
        const currentItem = items.getProductByID(buttonID);
        if(currentItem.seller == userInput.username)
        {
            setActiveIndex(State.viewYourItem);
        }else{
            setActiveIndex(State.viewItem);        }
    };
    const [pressedButtonID, setPressedButtonID] = React.useState(null);
    const [loginText, setLoginText] = React.useState("Please input username and password");
    function resetLoginText(){
        setLoginText("Please input username and password");
    }
    const [loginForm, setLoginForm] = React.useState({
        usernameInput: '',
        passwordInput: '',
        confirmPasswordInput: '',
        firstNameInput: '',
        lastNameInput: '',
        emailInput: '',
        phoneInput: ''
    });
    const [itemForm, setItemForm] = React.useState({
        title: '',
        description: '',
        price: ''
    });

    //#region dynamic button Stuff
    //needs to be here bc setActiveIndex
    function popbuttionListWithItems(){
        const buttons =[];
        const selectStmt = window.db.prepare(
            `SELECT * FROM Products`
        );
        const products = [];
        while (selectStmt.step()) {
            const product = selectStmt.getAsObject();
            products.push(product);
            buttons.push({id: product.itemID, label: product.title, onClick: () => {setPressedButtonID(product.itemID); SAIBasedOnItemOwnerShip(product.itemID);}});
        }
        selectStmt.free();
        return buttons;
    };
    //#endRegion

    //#region dropdown menu functions
    const [isOpen, setIsOpen] = React.useState(false);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const updateLoginForm = (event) => {
        const { name, value } = event.target;

        setLoginForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const updateItemForm = (event) => {
        const {name,value} = event.target;

        setItemForm((prev) => ({
            ...prev,
            [name]: value
        }));
    }
    //#endregion

    //content is a variable that holds the content to be returned so it can be passed into appshell once
    let content;

    //Uses custom panels and a state index to make a single page application.  States are obviously named.
    switch (activeIndex) {
        case State.menu:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <MenuPanel></MenuPanel>
                </React.Fragment>
            );
        break;
        case State.login:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {LoginPanel()}
                </React.Fragment>
            );
        break;
        case State.userPage:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <LoggedInUserPanel></LoggedInUserPanel>
                </React.Fragment>
            );
        break;
        case State.createAccount:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {CreateAccountPanel()}
                </React.Fragment>
            );
        break;
        case State.listItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ListItemPanel></ListItemPanel>    
                </React.Fragment>
            );
        break;
        case State.viewItems:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewItemsPanel></ViewItemsPanel>
                </React.Fragment>
            );
        break;
        case State.viewItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewItemPanel></ViewItemPanel>
                </React.Fragment>
            );
        break;
        case State.viewYourItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewYourItemPanel></ViewYourItemPanel>
                </React.Fragment>
            );
        break;
        case State.updateItemPrice:
        break;
        case State.deleteItem:
        break;
        case State.addCatToItem:
        break;    
        case State.removeCatFromItem:
        break;
        case State.purchaseItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <PurchaseItemPanel></PurchaseItemPanel>
                </React.Fragment>
            );
        break;
        case State.reviewItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ReviewItemPanel></ReviewItemPanel>
                </React.Fragment>
            );
        break;
        case State.failurePage:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <FailurePanel></FailurePanel>
                </React.Fragment>
            );
        break;
        default:
            content = (
                <React.Fragment>
                <ControlPanel />
                <h2>{errorText}</h2>
                </React.Fragment>
            );
            errorText = "Error: no matching state"
    }

    return <div style={styles.appShell}>{content}</div>;
 
    //#region functions for the different states.

    //ControlPanel is the HTML for the control panel state, ie the options bar at the top.
    function ControlPanel() {
        return (
            <section style={styles.optionsPanel} className="control-panel">
                
                {activeIndex !== State.menu && (
                    <button style={styles.backButton} onClick={() => {setActiveIndex(State.menu)}}>Return</button>
                )}

                <div style={styles.settingsWrapper}>
                    <button style={styles.settingsButton} onClick={toggleDropdown}>Settings</button>

                    {/* TODO make this do the things when visual update is started*/}
                    {isOpen && (
                        <ul style={styles.menuStyle}>
                            <li style={styles.itemStyle} onClick={() => setIsOpen(false)}>Action 1</li>
                            <li style={styles.itemStyle} onClick={() => setIsOpen(false)}>Action 2</li>
                            <li style={styles.itemStyle} onClick={() => setIsOpen(false)}>Action 3</li>
                        </ul>
                    )}
                </div>
            </section>
        );
    }

    //#region logging in portion
    //MenuPanel is the HTML for the menu state
    function MenuPanel() {
        resetLoginText();
        return (
            <section style={styles.menuPanel} className="menu-panel">

                <h2 style={styles.title}>Menu</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.login)}}>Login</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.createAccount)}}>create account</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.testState1)}}>Button list test</button>
            </section>
        );
    }

    function LoginPanel() {
        return (
            <form onSubmit={handleSubmitLogin}>
                <section style={styles.menuPanel} className="login-panel">

                    <h2 style={styles.title}>{loginText}</h2>

                    <label>
                        Username: <input
                            name="usernameInput"
                            value={loginForm.usernameInput}
                            onChange={updateLoginForm}
                        />
                    </label>

                    <label>
                        Password: <input
                            name="passwordInput"
                            type="password"
                            value={loginForm.passwordInput}
                            onChange={updateLoginForm}
                        />
                    </label>

                    <button type="submit" style={styles.playButton}onClick={() => {
                    }}>Login</button>
                </section>
            </form>
        );
    }

    function LoggedInUserPanel() {
        return (
            //TODO make a better way of remembering the current user than using userinput.username, which is cleared on every form submission.
            // TODO ^ This would require cookies
            <section style={styles.menuPanel} className="ValidLogin-panel">

                <h2 style={styles.title}>Logged in as {userInput.username}</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.listItem)}}>List New Item</button>
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.viewItems)}}>Browse Items</button>

            </section>
        );
    }

    function CreateAccountPanel() {
        return (                
            <form onSubmit={handleSubmitCreateAccount}>
                <section style={styles.menuPanel} className="CreateAccount-panel">
                    <h2 style={styles.title}>Create Account</h2>
                        <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                            <label>
                                Username: <input
                                    name="usernameInput"
                                    value={loginForm.usernameInput}
                                    onChange={updateLoginForm}
                                />
                            </label>
                                <section>   </section>
                            <label>
                                Password: <input
                                    name="passwordInput"
                                    type="password"
                                    value={loginForm.passwordInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>

                            <label>
                                Confirm Password: <input
                                    name="confirmPasswordInput"
                                    type="password"
                                    value={loginForm.confirmPasswordInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                First Name: <input
                                    name="firstNameInput"
                                    value={loginForm.firstNameInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                Last Name: <input
                                    name="lastNameInput"
                                    value={loginForm.lastNameInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                Email: <input
                                    name="emailInput"
                                    type="email"
                                    value={loginForm.emailInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                Phone Number: <input
                                    name="phoneInput"
                                    type="tel"
                                    value={loginForm.phoneInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                
                        </section>
                    <button type="submit" style={styles.playButton}>Create Account</button>
                </section>
            </form> 

        );
    }
    //#endregion

    //#region items panels
    function ListItemPanel() {
        return (
            //TODO: fill out form
            <form onSubmit={handleListItem}>
                <section style={styles.menuPanel} className="ListItem-panel">
                    <h2 style={styles.title}>List an Item</h2>
                        <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                            <label>
                                Title: <input
                                    name="title"
                                    type="text"
                                    value={itemForm.usernameInput}
                                    onChange={updateItemForm}
                                 />
                             </label>
                                <section>   </section>
                            <label>
                                Description: <input
                                    name="description"
                                    type="text"
                                    value={itemForm.description}
                                    onChange={updateItemForm}
                                />
                            </label>
                                <section>   </section>
                            <label>
                                Price: <input
                                    name="price"
                                    type="number"
                                    value={itemForm.price}
                                    onChange={updateItemForm}
                                />
                            </label>
                            <section>   </section>
                    </section>
                    <button type="submit" style={styles.playButton}>List Item</button>
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}> home </button>
                    </section>
                </form>    
        );
    }

    function ViewItemPanel() {
        let localItem = items.getProductByID(pressedButtonID)
        return (
            <section style={styles.menuPanel} className="View-Item-panel">

                <h2 style={styles.title}>{localItem.title}</h2>

                <p1 style={styles.subtitle}>{localItem.description}</p1>

                <p1 style={styles.subtitle}>Seller: {localItem.seller}</p1>

                <p1 style={styles.subtitle}>Price: {localItem.price}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localItem.datePosted}</p1>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.failurePage)}}>Purchase</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.failurePage)}}>Leave A Review</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }

    function ViewYourItemPanel() {
        let localItem = items.getProductByID(pressedButtonID)
        return (
            <section style={styles.menuPanel} className="View-Item-panel">

                <h2 style={styles.title}>{localItem.title}</h2>

                <p1 style={styles.subtitle}>{localItem.description}</p1>

                <p1 style={styles.subtitle}>Price: {localItem.price}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localItem.datePosted}</p1>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.failurePage)}}>Update Price</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.failurePage)}}>Delete Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.failurePage)}}>Add Category To Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.falurePage)}}>Remove Category from Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }
    //TODO: item purchase tied to each item page
    function PurchaseItemPanel() {
        return (
            <section style={styles.menuPanel} className="PurchaseItem-panel">

                <h2 style={styles.title}>Purchase [item name]</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Add to Cart</button>
            </section>
        );
    }

    //TODO: input to give review details and button to submit to DB
    function ReviewItemPanel() {
        return (
            <section style={styles.menuPanel} className="ReviewItem-panel">

                <h2 style={styles.title}>Review [item name]</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}></button>
            </section>
        );
    }

    //TODO: needs to display all items
    function ViewItemsPanel() {
        const buttonList = popbuttionListWithItems();
        return (
            <section style={styles.menuPanel} className="ViewItems-panel">

                <h2 style={styles.title}>Currently Listed Items</h2>
                {buttonList.map((button) => (
                    <button key={button.id} style={styles.playButton} onClick={button.onClick}>
                        {button.label}
                    </button>
                ))}
            </section>
        );
    }
    //#endregion
    //TODO: this is just in case something goes wrong, probably not necessary
    function FailurePanel() {
        return (
            <section style={styles.menuPanel} className="Failure-panel">

            <h2 style={styles.title}>Something went wrong :/</h2>
            <button style={styles.playButton} onClick={() => {setActiveIndex(State.menu)}}>Home</button>
            </section>
        );
    }
    function sanitizeInput(input) {
        const format = /[!@#$%^&*()_+-=[]{};':"\|,.<>\/?]+/;
        return input.replace(format, '');
    }

    function ClearForm() {
        setLoginForm({
            usernameInput: '',
            passwordInput: '',
            confirmPasswordInput: '',
            firstNameInput: '',
            lastNameInput: '',
            emailInput: '',
            phoneInput: ''
        });
    }

    function handleSubmitLogin(e) {
        e.preventDefault();

        userInput.username = sanitizeInput(loginForm.usernameInput);
        userInput.password = sanitizeInput(loginForm.passwordInput);

        handleLogin();
        ClearForm();
    }

    function handleSubmitCreateAccount(e) {
        e.preventDefault();

        userInput.username = sanitizeInput(loginForm.usernameInput);
        userInput.password = sanitizeInput(loginForm.passwordInput);
        userInput.confirmPassword = sanitizeInput(loginForm.confirmPasswordInput);
        userInput.firstName = sanitizeInput(loginForm.firstNameInput);
        userInput.lastName = sanitizeInput(loginForm.lastNameInput);
        userInput.email = sanitizeInput(loginForm.emailInput);
        userInput.phone = sanitizeInput(loginForm.phoneInput);

        let result = handleCreateAccount();
        ClearForm();
        if (result === "Account created successfully") {
            setActiveIndex(State.userPage);
        } else {
            setActiveIndex(State.createAccount);
        }
    }

    async function  handleLogin(){
        let loginSuccess = await account.CheckLogin(userInput.username, userInput.password);
        if(loginSuccess == true){
            resetLoginText();
            setActiveIndex(State.userPage);
        } else {
            setLoginText("Invalid Input, try again.");
            setActiveIndex(State.login);
        }
    }

    function handleCreateAccount(e) {
        let createAccountSuccess = account.CreateAccount(
            userInput.username,
            userInput.password,
            userInput.confirmPassword,
            userInput.firstName,
            userInput.lastName,
            userInput.email,
            userInput.phone
        );
        return createAccountSuccess;
    }

    function handleListItem(e) {
        let listItemSuccess = item.addProduct(
            //How do we pull the current user? just store it in a variable?
            listItemInput.title,
            listItemInput.description,
            listItemInput.price
        );
        //addCategoryToProduct ???
        return listItemSuccess;
    }
}
