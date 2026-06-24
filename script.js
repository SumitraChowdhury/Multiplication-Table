let m=Number(prompt("Enter the lowest number"))
let n=Number(prompt("Enter the highest number"))
let r=Number(prompt("Enter the reject number"))

for (let i= m; i <=n; i++) 
{
    if(i != r)
    {
        console.log("====="+i+"'s Multiplication table is start =====")

        for(let j=1; j<=10; j++)
        {
            if(i*j == 30)
            {
                continue;
            }
            else if(i*j == 40)
            {
                continue;
            }
            else if(i*j == 50)
            {
                continue;
            }
            else
            {
                console.log(i+" x " +j+ " = " +i*j)
            }
        }

        if (i<n) 
        {
            console.log("====="+i+"'s Multiplication table is end =====")
        }
        else
        {
            console.log("All the Multiplication table is done")
        }
    }
}