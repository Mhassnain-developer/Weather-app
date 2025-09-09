function wheathercontainer() {
    const inputRef = document.querySelector("#cityname")
    const cityname = inputRef.value;
    console.log(cityname);
}

axios 
.get(`http://127.0.0.1:5500/task/location%20forms.html weather? city= ${cityname}`)

.then((res) =>  {
    console.log(res.data.current.feelslike_c);

})
.catch ((err) => {
    console.log(err);
});



const dataPromise = new promise((sucess,error)=> {
    if(5 == 5) {
        success({
            message:"data saved"
        });
    }
        else {
            error ({
                message:"error"
            })
        }

});

dataPromise
.then ((res) => {
    console.log(res);

})
.catch((error)=> {
    console.log(error);
});


