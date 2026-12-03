class account {
    static AddLine(Username, Password, FirstName, LastName, Email, Phone) {
        const insertStmt = window.db.prepare(
            `INSERT INTO Users (username, password, firstName, lastName, email, phoneNum) VALUES (?, ?, ?, ?, ?, ?)`
        );
        insertStmt.run([Username, Password, FirstName, LastName, Email, Phone]);
        insertStmt.free();
    }

    static CheckLogin(Username, Password) { 
        const selectStmt = window.db.prepare(
            `SELECT 1 FROM Users WHERE username = ? AND password = ?`
        );
        selectStmt.bind([Username, Password]);
        const exists = selectStmt.step();
        selectStmt.free();

        if(exists){
            return true;
        }
        else{
            return false;
        }
    }

    static CheckUniqueKey(Key, Value) { 
        const selectStmt = window.db.prepare(
            `SELECT 1 FROM Users WHERE ${Key} = ?`
        );
        selectStmt.bind([Value]);
        const exists = selectStmt.step();
        selectStmt.free();

        if(exists){
            return true;
        }
        else{
            return false;
        }
    }

    static CreateAccount(Username, Password, Password2, FirstName, LastName, Email, Phone) {
        if (Password !== Password2) {
            return "Passwords do not match";
        }

        if(this.CheckUniqueKey("username", Username)){
            return "Username already exists";
        }
        else if(this.CheckUniqueKey("email", Email)){
            return "Email already exists";
        }
        else if(this.CheckUniqueKey("phoneNum", Phone)){
            return "Phone number already exists";
        }
        else{
            this.AddLine(Username, Password, FirstName, LastName, Email, Phone);
            return "Account created successfully";
        }
    }
    
    static findUsersPostedTwice(CatX, CatY, DatePosted) {
        // advanced query 2
        // find users who posted at least two different items on the same day
        // one item must belong to category X, and the other must belong to category Y
        // two categories will be entered by the user
        const selectStmt = window.db.prepare(
            'SELECT * FROM Users WHERE username IN ((SELECT * FROM Products GROUP BY seller, itemID, datePosted HAVING COUNT(datePosted)>=2) AND (SELECT * FROM Products WHERE seller IN (SELECT * FROM CategoryRelations GROUP BY itemID, categoryName HAVING COUNT(DISTINCT categoryName>=2) AND (categoryName=? OR categoryName=?))'
        );
        selectStmt.bind([DatePosted, CatX, CatY]);
        const users = []
        while(selectStmt.step()){
            users.push(selectStmt.getAsObject());
        }
        selectStmt.free();
        return users;
    }

    static findAllReviewers() {
        // advanced query 5
        // Display all users who have submitted one or more reviews, and every review they have written is rated poor
        const selectStmt = window.db.prepare(
            //'SELECT * FROM Users WHERE username IN (SELECT username FROM(SELECT rating, COUNT(rating) as counter FROM Reviews GROUP BY counter, rating HAVING counter>=2 AND max(rating) = ?))'
            'SELECT u.* FROM Users u JOIN Reviews r ON u.username = r.poster WHERE r.rating<=3 AND u.username NOT IN (SELECT poster FROM Reviews WHERE rating>3)'
        );
        const users = [];
        while(selectStmt.step()){
            users.push(selectStmt.getAsObject());
        }
        selectStmt.free();
        return users;
    }

    static findNoNegativeReviews() {
        //maybe use joins?
        // advanced query 6
        // find all users whose posted items have never received a Poor review.
        // Items with no reviews should also satisfy this condition
        const selectStmt = window.db.prepare(
           // 'SELECT * FROM Users WHERE username IN (SELECT * FROM Products WHERE itemID NOT IN (SELECT * FROM Reviews GROUP BY itemID HAVING max(rating)<=3))'
           'SELECT * FROM Users WHERE username NOT IN (SELECT poster FROM Reviews WHERE rating<=3)' 
        )
        const users = [];
        while(selectStmt.step()){
            users.push(selectStmt.getAsObject());
        }
        selectStmt.free();
        return users;
    }
}
window.account = account;
globalThis.account = account;
