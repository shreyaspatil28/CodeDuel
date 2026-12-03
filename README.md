# CodeDuel

## Running

To run the project use the following commands 

`npm init -y`

`npm i express`

`node server.js`

Then open the required links starting with `https://localhost`

## Endpoints

`GET /students` endpoint returns the averages of the students along with the names by using a for loop to iterate on students array.

`GET /students/top` gives the highest scorer again by iterating through students. This endpoint is above `GET /students/:id` because otherwise 'top' will be read as id and this endpoint will not be executed. We should place specific routes above dynamic routes.

`GET /students/:id` is a dynamic endpoint which gives details of the student corresponding to that id.

`GET /stats` gives the total class' average.

## Errors Occurred

When the functions call student and student length is zero then while calculating average it will become division by zero so made a edge case condition for that

TypeError occurred for `GET /students/top` as I had mistakenly used `students[id]` instead of `students[id-1]`.
