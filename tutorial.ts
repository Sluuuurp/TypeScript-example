// let id: number = 5;
// let company: string = "Acme Corp";
// let isPublished: boolean = true;

// let ids: number[] = [1,2,3,4,5];
// let x: any = "pedro";
// let xArr: any[] = ["pedro", 0, true]

//***************** Fonction *******************/

// const concatenate = (a: string, b: string): string =>{
//     return a +b;
// }

// console.log(concatenate("hello ","world"));


//****************** objet *****************/

// interface UserInterface {
//     id: number;
//     name: string;
//     age?: number; 
//     greet(message: string): void;
// }

//le ? permet de dire que la valur est optionnel
// void car la fonction ne return rien mais sinon on indique le type de la valeur de retour

// const User: UserInterface ={
//     id: 2,
//     name: "Pedro",
//     greet(message) {
//         console.log(message);
//     }
// }

// User.greet('hello');


//**************** Type Union *****************/
//si on ne sait pas a quoi s'attendre comme type (par exemple recuperation d'un back)

// const printID = (id: string | number) => {
//     console.log("ID: " + id);
// }

// printID(12354);

//************* Creation de son propre type ***********/
// type IDFeildType = string | number;

// const printID = (id: IDFeildType) => {
//     console.log("ID: " + id);
// }

// printID(12354);


//******************* Intersections ******************/

// interface UserIdentity {
//     id: number;
//     email: string;
// }

// interface BusinessPartner {
//     name: string;
//     creditScore: number;
// }

// type Employee = BusinessPartner & UserIdentity

// const signContract =(employee: Employee): void => {
//     console.log(
//         "Contract signed by " + employee.name + " with email: " + employee.email
//     );
// };

// signContract({
//     name: "Pedro",
//     creditScore: 800 ,
//     id: 34 ,
//     email: "test@gmail.com"
// })


//************** Enums *************/

// enum LoginError {
//     Unauthorized = "unauthorized",
//     NoUser = "nouser",
//     WrongCredentials = "wrongcredentials",
//     Internal = "internal"
// }

// const printErrorMsg = (error: LoginError) => {
//     if (error == LoginError.Unauthorized){
//         console.log("User not authorized");
//     } 
//     else if(error == LoginError.NoUser){
//         console.log("No user was found with that username");
//     }
//     else if( error == LoginError.WrongCredentials){
//         console.log("wrong Username/Password combination");
//     }
//     else{
//         console.log("internal error")
//     }
// };

// printErrorMsg(LoginError.WrongCredentials);


//***************** generics types *******************/
//Le T coresspond au type generique, cad que c'est au moment d'instancier la classe que l'on va lui passer son type

class StorageContainer<T> {
    private contents: T[]

    constructor(){
        this.contents =[];
    }

    addItem(item: T): void{
        this.contents.push(item);
    }

    getItem(index: number): T | undefined {
        return this.contents[index];
    }
}

const usernames = new StorageContainer<string>();
usernames.addItem("hello")
usernames.addItem("world")
console.log(usernames.getItem(0))


const friendsCount = new StorageContainer<number>();
friendsCount.addItem(56)
friendsCount.addItem(85)
console.log(friendsCount.getItem(1))




//*************** read only propreties ***********************************/

interface Employee {
    readonly employeeId: number;
    readonly startDate: Date;

    name: string;
    departement: string;
}

const employee: Employee = {
    employeeId: 123,
    startDate: new Date(),
    name: "Flo",
    departement: "Finance",
};

employee.name = "Jess";
employee.employeeId = 66666666

console.log(employee)