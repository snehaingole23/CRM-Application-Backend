exports.userResponse = (users) =>{

    let userResult = [];
    users.forEach(element => {
         userResult.push({
 
              name : element.name,
              userId : element.userId,
              email : element.email,
              userType : element.userType,
              userstatus : element.userStatus
         })
    });
    return userResult;
}