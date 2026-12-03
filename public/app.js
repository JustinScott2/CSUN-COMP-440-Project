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

let itemList = [];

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
    addCatToItem: 10,
    removeCatFromItem: 11,
    purchaseItem: 12,
    reviewItem: 13,
    viewReviews: 14,
    viewReview: 15,
    failurePage: 16, //page in event of any type of error when viewing other pages
    viewAdvancedQueries: 17,
    Q1: 18,
    Q2: 19,
    Q3: 20,
    Q4: 21,
    Q5: 22,
    Q6: 23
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

    //#region area for react.usestates 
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
        price: '',
        categories: '',
    });
    const [reviewForm, setReviewForm] = React.useState({
        itemID: '',
        poster: '',
        revTitle: '',
        revText: '',
        rating: ''
    })
    const [Q1Form, setQ1Form] = React.useState({
        cat: ''
    })
    
    const [Q1Input, setQ1Input] = React.useState(null);
    
    const [Q2Form, setQ2Form] = React.useState({
        catx: '',
        caty: '',
    })

    const [Q2Input, setQ2Input] = React.useState(null);
    
    const [Q3Form, setQ3Form] = React.useState({
        username: '',
    })
    
    const [Q3Input, setQ3Input] = React.useState(null);
    
    const [Q4Form, setQ4Form] = React.useState({
        date: ''
    })
    const [Q4Input, setQ4Input] = React.useState(null);

    const [Q5Input, setQ5Input] = React.useState(null);

    const [Q6Input, setQ6Input] = React.useState(null);
    
    const [updatePrice, setNewPrice] = React.useState('');
    const [changeCat, setNewCat] = React.useState('');
    //#endregion
    // 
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

    function popRevList(){
        const buttons =[];
        const selectStmt = window.db.prepare(
            `SELECT * FROM Reviews`
        );
        const reviews = [];
        while (selectStmt.step()) {
            const review = selectStmt.getAsObject();
            reviews.push(review);
            buttons.push({
                id: `${review.itemID}:${review.poster}`,
                label: review.revText,
                onClick: () => {
                    setPressedButtonID(review.itemID);
                    setReviewForm((prev) => ({ ...prev, poster: review.poster }));
                    setActiveIndex(State.viewReview);
                }
            });
        }
        selectStmt.free();
        return buttons;
    };

    //#endregion

    //#region dropdown menu functions

    const updateQ1Form = (event) => {
        setQ1Form({ cat : event.target.value });
    }
    
    const updateQ2Form = (event) => {
        const { name, value } = event.target;

        setQ2Form((prev) => ({
            ...prev,
            [name]: value
        }));
       // setQ2Form({catx : event.target.value }, {caty : event.target.value});
    }

    const updateQ3Form = (event) => {
        setQ3Form({ username : event.target.value });
    }
    
    const updateQ4Form = (event) => {
        setQ4Form({ date : event.target.value });
    }
    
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

    const updateRevForm = (event) => {
        const { name, value } = event.target;

        setReviewForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const updatePriceForm = (event) => {
        setNewPrice(event.target.value);
    };

    const updateSetCat = (event) => {
        setNewCat(event.target.value);
    };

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
                {ListItemPanel()}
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
        case State.viewItems:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewItemsPanel></ViewItemsPanel>
                </React.Fragment>
            );
        break;
        case State.viewReview:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewReviewPanel></ViewReviewPanel>
                </React.Fragment>
            );
        break;
        case State.viewReviews:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewReviewsPanel></ViewReviewsPanel>
                </React.Fragment>
            );
        break;
        case State.viewAdvancedQueries:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewAdvancedQueriesPanel></ViewAdvancedQueriesPanel>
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
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {UpdatePricePanel()}
                </React.Fragment>
            );
        break;
        case State.addCatToItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {AddCategoryPanel()}
                </React.Fragment>
            );  
        break;    
        case State.removeCatFromItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {RemoveCategoryPanel()}
                </React.Fragment>
            );  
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
                {ReviewItemPanel()}
                </React.Fragment>
            );
        break;
        case State.Q1:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {Q1Panel()}
                </React.Fragment>
            );
        break;
        case State.Q2:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {Q2Panel()}
                </React.Fragment>
            );
        break;
        case State.Q3:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {Q3Panel()}
                </React.Fragment>
            );
        break;
        case State.Q4:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {Q4Panel()}
                </React.Fragment>
            );
        break;
        case State.Q5:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {Q5Panel()}
                </React.Fragment>
            );
        break;
        case State.Q6:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {Q6Panel()}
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
        
    //MenuPanel is the HTML for the menu state
    function MenuPanel() {
        resetLoginText();
        //<button style={styles.playButton} onClick={() => {setActiveIndex(State.testState1)}}>Button list test</button>
        return (
            <section style={styles.menuPanel} className="menu-panel">

                <h2 style={styles.title}>Menu</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.login)}}>Login</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.createAccount)}}>create account</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.viewAdvancedQueries)}}>Advanced Queries</button>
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
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.viewReviews)}}>Browse Reviews</button>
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
    
    function ListItemPanel() {
        return (
            <form onSubmit={handleListItem}>
                <section style={styles.menuPanel} className="ListItem-panel">
                    <h2 style={styles.title}>List an Item</h2>
                        <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                            <label>
                                Title: <input
                                    name="title"
                                    type="text"
                                    value={itemForm.title}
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
                            <label>
                                Categories: <input
                                    name="categories"
                                    type="text"
                                    value={itemForm.categories}
                                    onChange={updateItemForm}
                                />
                            </label>
                            <section>   </section>
                    </section>
                    <button type="submit" style={styles.playButton}>List Item</button>
                <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Home</button>
                    </section>
                </form>    
        );
    }
    
    function UpdatePricePanel() {
        return (
            <form onSubmit={handleUpdatePrice}>
                <section style={styles.menuPanel} className="UpdatePrice-panel">
                    <h2 style={styles.title}>Change Price</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            New Price: <input
                                name="price"
                                type="number"
                                step="any"
                                value={updatePrice}
                                onChange={updatePriceForm}
                            />
                        </label>
                    </section>
                    <button type="submit" style={styles.playButton}>Change Price</button>
                </section>
            </form>    
        );
    }
    
    function ViewAdvancedQueriesPanel() {
        return (
            <section style={styles.menuPanel} className="AdvancedQueries-panel">

                <h2 style={styles.title}>Advanced Queries</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.Q1)}}>Query 1</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.Q2)}}>Query 2</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.Q3)}}>Query 3</button>
                
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.Q4)}}>Query 4</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.Q5)}}>Query 5</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.Q6)}}>Query 6</button>
            </section>
        );
    }

    //advanced queries
                //<form>
                  //  <label for="cat">Category:</label><br>
                   // <input type="text" id="cat" name="cat"><br>
                //</form>
                        //<p1 styles={styles.subtitle}>{funcQ1().map(items => <li>{items}</li>}</p1>
    function Q1Panel() {
        const itemList = Q1Input === null ? null : Q1Input.length>0 ? Q1Input.map(product => (<li key={product.itemID}>{product.title} - Price: {product.price}</li>)) : <li>No items found</li>;
        return (
            <form onSubmit={handleUpdateQ1}>
                <section style={styles.menuPanel} className="Q1-panel">
                    {itemList && <ul style={styles.subtitle}>{itemList}</ul>}
                    <h2 style={styles.title}>Advanced Query 1</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            Category: <input
                                name="cat"
                                value={Q1Form.cat}
                                onChange={updateQ1Form}
                                />
                        </label>
                        </section>
                        <button type="submit" style={styles.playButton}>Search</button>
                    <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
                </section>
            </form>
        );
    }

    //let returnList = itemList.map(items=><li>{items}</li>);
    // 
    function Q2Panel() {
        const Q2itemList = Q2Input === null ? null : Q2Input.length>0 ? Q2Input.map(q2item => (<li key={q2item.username}>{q2item.username}</li>)) : <li>No items found</li>;
        return (
            <form onSubmit={handleUpdateQ2}>
                <section style={styles.menuPanel} className="Q2-panel">
                    {Q2itemList && <ul style={styles.subtitle}>{Q2itemList}</ul>}
                    <h2 style={styles.title}>Advanced Query 2</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            Category A: <input
                                name="catx"
                                value={Q2Form.catx}
                                onChange={updateQ2Form}
                                />
                            Category B: <input
                                name="caty"
                                value={Q2Form.caty}
                                onChange={updateQ2Form}
                                />
                        </label>
                        </section>
                    <button type="submit" style={styles.playButton}>Search</button>
                    <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
                </section>
            </form>
        );
    }
        
    function Q3Panel() {
        const Q3itemList = Q3Input === null ? null : Q3Input.length>0 ? Q3Input.map(q3item => (<li key={q3item.itemID}>{q3item.title} - {q3item.description}</li>)) : <li>No items found</li>;
        return (
            <form onSubmit={handleUpdateQ3}>
                <section style={styles.menuPanel} className="Q3-panel">
                    {Q3itemList && <ul style={styles.subtitle}>{Q3itemList}</ul>}
                    <h2 style={styles.title}>Advanced Query 3</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            Username: <input
                                name="username"
                                value={Q3Form.username}
                                onChange={updateQ3Form}
                                />
                        </label>
                        </section>
                        <button type="submit" style={styles.playButton}>Search</button>
                    <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
                </section>
            </form>
        );
    }
    //key={Q4user.username}>{Q4user.username}
    function Q4Panel() {
        const Q4itemList = Q4Input === null ? null : Q4Input.length>0 ? Q4Input.map(Q4user => (<li key={Q4user.username}>{Q4user.username}</li>)) : <li>No items found</li>;
        return (
            <form onSubmit={handleUpdateQ4}>
                <section style={styles.menuPanel} className="Q4-panel">
                    {Q4itemList && <ul style={styles.subtitle}>{Q4itemList}</ul>}
                    <h2 style={styles.title}>Advanced Query 4</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            Date (MM/DD/YYYY): <input
                                name="date"
                                value={Q1Form.date}
                                onChange={updateQ4Form}
                                />
                        </label>
                        </section>
                        <button type="submit" style={styles.playButton}>Search</button>
                    <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
                </section>
            </form>
        );
    }

    function Q5Panel() {
        const Q5userList = Q5Input === null ? null : Q5Input.length>0 ? Q5Input.map(Q5users => (<li key={Q5users.username}>{Q5users.username}</li>)) : <li>No items found</li>;
        return (
            <form onSubmit={handleUpdateQ5}>
                <section style={styles.menuPanel} className="Q1-panel">
                    {Q5userList && <ul style={styles.subtitle}>{Q5userList}</ul>}
                    <h2 style={styles.title}>Advanced Query 5</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        </section>
                        <button type="submit" style={styles.playButton}>Search</button>
                    <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
                </section>
            </form>
        );
    }

    function Q6Panel() {
        const Q6userList = Q6Input === null ? null : Q6Input.length>0 ? Q6Input.map(Q6users => (<li key={Q6users.username}>{Q6users.username}</li>)) : <li>No items found</li>;
        return (
            <form onSubmit={handleUpdateQ6}>
                <section style={styles.menuPanel} className="Q1-panel">
                    {Q6userList && <ul style={styles.subtitle}>{Q6userList}</ul>}
                    <h2 style={styles.title}>Advanced Query 6</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        </section>
                        <button type="submit" style={styles.playButton}>Search</button>
                    <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
                </section>
            </form>
        );
    }
    
    function AddCategoryPanel() {
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        return (
            <form onSubmit={handleAddCat}>
                <section style={styles.menuPanel} className="add-cat-panel">
                    <h2 style={styles.title}>add new category to {categoriesList}</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            New Category: <input
                                name="category"
                                value={changeCat}
                                onChange={updateSetCat}
                            />
                        </label>
                    </section>
                    <button type="submit" style={styles.playButton}>add new category</button>
                </section>
            </form>    
        );
    }
    
    function RemoveCategoryPanel() {
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        return (
            <form onSubmit={handleRemoveCat}>
                <section style={styles.menuPanel} className="add-cat-panel">
                    <h2 style={styles.title}>remove a category from {categoriesList}</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            Removed Category: <input
                                name="category"
                                value={changeCat}
                                onChange={updateSetCat}
                            />
                        </label>
                    </section>
                    <button type="submit" style={styles.playButton}>remove the category</button>
                </section>
            </form>    
        );
    }
    
    function ViewItemPanel() {
        const localItem = items.getProductByID(pressedButtonID)
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        console.log("found categories of item: ", categoriesList);
        return (
            <section style={styles.menuPanel} className="View-Item-panel">

                <h2 style={styles.title}>{localItem.title}</h2>

                <p1 style={styles.subtitle}>{localItem.description}</p1>

                <p1 style={styles.subtitle}>Seller: {localItem.seller}</p1>

                <p1 style={styles.subtitle}>Price: {localItem.price}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localItem.datePosted}</p1>

                <p1 style={styles.subtitle}>Item Categories: {categoriesList}</p1>

                <button style={styles.playButton} onClick={() => {items.deleteProduct(pressedButtonID); setActiveIndex(State.userPage)}}>Purchase</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.reviewItem)}}>Leave A Review</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }
    
    function ViewYourItemPanel() {
        let localItem = items.getProductByID(pressedButtonID)
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        return (
            <section style={styles.menuPanel} className="View-Item-panel">

                <h2 style={styles.title}>{localItem.title}</h2>

                <p1 style={styles.subtitle}>{localItem.description}</p1>

                <p1 style={styles.subtitle}>Price: {localItem.price}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localItem.datePosted}</p1>

                <p1 style={styles.subtitle}>Item Categories: {categoriesList}</p1>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.updateItemPrice)}}>Update Price</button>

                <button style={styles.playButton} onClick={() => {items.deleteProduct(pressedButtonID); setActiveIndex(State.userPage)}}>Delete Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.addCatToItem)}}>Add Category To Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.removeCatFromItem)}}>Remove Category from Item</button>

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
    
    function ReviewItemPanel() {
        return (
            <form onSubmit={handleReview}>
                <section style={styles.menuPanel} className="ReviewItem-panel">

                    <h2 style={styles.title}>Input Review Information</h2>

                    <label>
                        Review Title: <input
                            name="revTitle"
                            value={reviewForm.revTitle}
                            onChange={updateRevForm}
                        />
                    </label>

                    <label>
                        Review Text: <input
                            name="revText"
                            value={reviewForm.revText}
                            onChange={updateRevForm}
                        />
                    </label>
                    <label>
                        Rating (1-10): <input
                            name="rating"
                            value={reviewForm.rating}
                            onChange={updateRevForm}
                        />
                    </label>

                    <button type="submit" style={styles.playButton}onClick={() => {handleRevSubmit()}}>Submit Review</button>
                </section>
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </form>
        );
    }
    
    function ViewReviewPanel() {
        let localReview = reviews.getReview(pressedButtonID, reviewForm.poster)
        return (
            <section style={styles.menuPanel} className="View-Review-panel">

                <h2 style={styles.title}>{localReview.revTitle}</h2>

                <p1 style={styles.subtitle}>{localReview.revText}</p1>

                <p1 style={styles.subtitle}>Reviwer: {localReview.poster}</p1>

                <p1 style={styles.subtitle}>Rating: {localReview.rating}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localReview.datePosted}</p1>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }
    
    function ViewReviewsPanel() {
        const revList = popRevList();
        return (
            <section style={styles.menuPanel} className="ViewReviews-panel">

                <h2 style={styles.title}>Current Reviews</h2>
                {revList.map((button) => (
                    <button key={button.id} style={styles.playButton} onClick={button.onClick}>
                        {button.label}
                    </button>
                ))}
            </section>
        );
    }
    
    //TODO: this is just in case something goes wrong, probably not necessary
    function FailurePanel() {
        return (
            <section style={styles.menuPanel} className="Failure-panel">

            <h2 style={styles.title}>Something went wrong :/</h2>
            <button style={styles.playButton} onClick={() => {setActiveIndex(State.menu)}}>Home</button>
            </section>
        );
    }
    


    function handleListItem(e) {
        e.preventDefault();
        const title = sanitizeInput(itemForm.title);
        const description = sanitizeInput(itemForm.description);
        const price = Number(itemForm.price);
        const categories = itemForm.categories
            .split(",")
            .map((category) => sanitizeInput(category.trim()))
            .filter(Boolean);
        if(!title || !description || itemForm.price === '' || !Number.isFinite(price)) {
            console.log("cannot add item, one or more null input: ", itemForm);
            return;
        }

        const addedItemID = items.addProduct(title, description, userInput.username, price, categories);
        if (addedItemID === null) {
            return;
        }

        setItemForm({ title: '', description: '', price: '', categories: '' });
        setActiveIndex(State.userPage);
    }



    function handleUpdatePrice(e) {
        e.preventDefault();

        const price = Number(updatePrice);
        if (updatePrice === '' || !Number.isFinite(price)) {
            console.log("cannot update price, NaN", updatePrice);
            return;
        }
        items.updateProdPrice(pressedButtonID, price);
        setNewPrice('');
        setActiveIndex(State.userPage);
    }


    function handleAddCat(e) {
        e.preventDefault();
        items.assignSingleCategoryToProduct(pressedButtonID, changeCat);
        setNewCat('');
        setActiveIndex(State.userPage);
    }


    function handleRemoveCat(e) {
        e.preventDefault();
        const tempCat = sanitizeInput(changeCat);
        items.removeCatProdRelation(pressedButtonID, tempCat);
        setNewCat('');
        setActiveIndex(State.userPage);
    }


    //#endregion
    
    
    //#region reviews

    function handleReview(e){
        e.preventDefault();
        setReviewForm(pressedButtonID, loginForm.usernameInput, reviewForm.revTitle, reviewForm.revText, reviewForm.rating);
        ClearForm();
    }

    function handleRevSubmit()
    {
        reviewForm.itemID = pressedButtonID;
        reviewForm.poster = userInput.username;
        console.log(reviewForm);
        if(!reviewForm.itemID || !reviewForm.poster || !reviewForm.revTitle || !reviewForm.revText || !reviewForm.rating)
        {
            console.log("cannot add review, one or more null input: ", reviewForm);
            setActiveIndex(State.reviewItem);
        }else{
        reviews.addReview(reviewForm.itemID, reviewForm.poster, sanitizeInput(reviewForm.revTitle), sanitizeInput(reviewForm.revText), Number(sanitizeInput(reviewForm.rating)));
        setActiveIndex(State.userPage);}
    }


    //#endregion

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

    //#region handler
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

    function handleUpdateQ1(e) {
        e.preventDefault();
        setQ1Input(items.findHighestPriceByCategory(Q1Form.cat.trim()));
    }
    function handleUpdateQ2(e) {
        e.preventDefault();
        setQ2Input(account.findUsersPostedTwice(Q2Form.catx, Q2Form.caty));
    }
    function handleUpdateQ3(e) {
        e.preventDefault();
        setQ3Input(items.findAllUserItems(Q3Form.username.trim()));
    }
    function handleUpdateQ4(e) {
        e.preventDefault();
        setQ4Input(items.findUserMostListings(Q4Form.date));
    }
    function handleUpdateQ5(e) {
        e.preventDefault();
        setQ5Input(account.findAllReviewers());
    }
    function handleUpdateQ6(e) {
        e.preventDefault();
        setQ6Input(account.findNoNegativeReviews());
    }
}
