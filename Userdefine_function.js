function sum(a, b)
{
    let c=a+b;
    console.log("The sum is :"+c);
}
sum(10,20)

function Fact(N)
{
    for(i=1,F=1;i<=N;i++)
    {
        F=F*i;
    }
    console.log("Factorial is :"+F);
}

Fact(5);

function Table(N)
{
    for(i=1;i<=10;i++)
    {
        T=N*i;
        console.log(N+"*"+i+"="+T);
    }
}
Table(5);

