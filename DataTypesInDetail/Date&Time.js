/*
Creating a date Object::
OP-->2025-07-30T11:53:25.979Z
*/
// let myDate = new Date()
// console.log(myDate); 
// console.log(typeof myDate); //object

// //Creating date variable::
// let anotherDate = Date()
// console.log(anotherDate);
// console.log(typeof anotherDate);//string



/*
Converts the date object to this format
--> Wed Jul 30 2025 17:23:25 GMT+0530 (India Standard Time)::
*/
// console.log(myDate.toString());

/*
Converts the date object to this format
-->(Wed Jul 30 2025)::
*/
// console.log(myDate.toDateString());

/*
Converts the date object to this format 
-->(30/7/2025, 5:25:26 pm)::
*/
// console.log(myDate.toLocaleString());

/*
Converts the date object to this format 
-->(30/7/2025)::
*/
// console.log(myDate.toLocaleDateString());

/*
Converts the date object to this format 
-->(2025-07-30T11:58:25.780Z)::
*/
// console.log(myDate.toJSON());

/*
Converts the date object to this format 
-->(2025-07-30T11:59:29.862Z)::
*/
// console.log(myDate.toISOString());

// //Date is an object type::
// console.log(typeof myDate);

/*
To decleare a date object with a specific date::
--> January starts from 0 when written in single digit because of array indexing::
*/
// let myCreatedDate = new Date(2025, 6, 30, 5, 36);
// console.log(myCreatedDate.toLocaleString());

/*
To decleare date in more specific way like in (yy-mm-dd) format::
--> January starts from 1 when written in double digit::
*/
// let myCreatedDate = new Date("2025-07-30");
// console.log(myCreatedDate.toLocaleString());

/*
To decleare date in more specific way like in (mm-dd-yy) format::
*/
// let myCreatedDate = new Date("01-14-2025")
// console.log(myCreatedDate.toLocaleDateString());

/*
TO find the timestamp: from a certain time to current time ,
below time stamp is from 1st august 1970 to current time
it returns time in milliseconds ::
*/
// let myTimeStamp = Date.now()
// console.log(myTimeStamp);

/*
To find the time from  14/01/2025 date to current time 
but it returns time in milliseconds::
*/
// console.log(Math.floor(myCreatedDate.getTime()/1000));

//From custom date to current date in years::
// console.log(Math.floor((((((myCreatedDate.getTime()/1000)/60)/60)/24)/30)/12));


/*
To Convert the time from milliseconds to seconds
take floor since value comes in decimal::
*/
// console.log(Math.floor(Date.now()/1000));


/**
TO get no of days form a certain date to current date::
*/
// let myDate = new Date("07-31-2025")
// let today = new Date()

// let daysDifference = today.getTime() - myDate.getTime()
// console.log(Math.floor(daysDifference / (1000 * 60 * 60 * 24)));



/*
TO get month, date, day , year, hours, minutes, seconds from a date object::
*/
let newDate = new Date()
// console.log(newDate);
// console.log(newDate.getMonth() + 1);
// console.log(newDate.getDay());
// console.log(newDate.getFullYear());

//To get in our own Format::
console.log(`The Date is ${newDate.getDate()} and time is ${newDate.getTime()}`);

//We can Customize toLocaleString() according our own way::
console.log(
    newDate.toLocaleString('default', {
    weekday: "long",
    Date:  "long"
})
);
