//promise
// isHalwaThere=true
// function waitInQueue(){
//     return new Promise((resolve , reject)=>{
//         setTimeout(()=>{
//             if(isHalwaThere){
//                 resolve('buy 1/2 kg halwa')
//             }
//             else{
//                 reject('halwa finishes')
//             }
//         },1000)
//     })
// }

// function buyHalwa(){
//     waitInQueue().then((message)=>{
//         console.log(message)
//     })
//     .catch((error)=>{
//         console.log(error)
//     })
//     .finally(()=>{
//         console.log('Go Home')
//     })
// }

// buyHalwa()

//async and awaits

isHalwaThere=false
function waitInQueue(){
    return new Promise((resolve , reject)=>{
        setTimeout(()=>{
            if(isHalwaThere){
                resolve('buy 1/2 kg halwa')
            }
            else{
                reject('halwa finishes')
            }
        },1000)
    })
}

async function buyHalwa(){
    try{
        let result = await waitInQueue();
        console.log(result)
    }
    catch(error){
        console.log('Halwa Over')
    }
}
 

buyHalwa()


