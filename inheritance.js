class Employee{  //parent
    constructor(name,age,salary){
        this.name = name,  //current object ne refer cheyan this
        this.age = age,
        this.salary = salary
    }
    getDetails(){  //method or func
        console.log(this.name,this.age,this.salary);
        
    }
}

// let e1 = new Employee("anu",25,15000)
// let e2 = new Employee("komu",21,18000)
// e1.getDetails()
// e2.getDetails()


//inheritance ore parent class and child class indavum parent class inte methods and properties child clsss ilekk extend cheytrh edkknath aan inheritance


class Manager extends Employee{

}
let m1 = new Manager("anu",25,1500)
m1.getDetails()