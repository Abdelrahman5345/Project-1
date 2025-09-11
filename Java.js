   let budget = 1000000
   
   let Product_1 = {
      Name: "Iphone",
      Price: 100000,
      Instock: true
   }
   let Product_2 = {
      Name: "Hoodie",
      Price: 700,
      Instock: false
   }
   let Product_3 = {
      Name: "Burger",
      Price: 100,
      Instock: true
   }
   let Products = [Product_1,Product_2,Product_3]
   // Here is the total price
   if (Product_1.Price > 100) {
      document.writeln("total Price:")
      document.writeln(Product_1.Price * 90/100)
      document.write("<br>") 
      document.write("<br>")
   }else {
      document.writeln("total Price:")
      document.write(Product_1.Price)
   }

   if (Product_2.Price > 100) {
      document.writeln("total Price:")
      document.writeln(Product_2.Price * 90/100)
      document.write("<br>")
      document.write("<br>")
   } else {
      document.writeln("total Price:")
      document.write(Product_2.Price)
   }

   if (Product_3.Price > 100) {
      document.writeln("total Price:")
      document.writeln(Product_3.Price * 90/100)
   } else {
      document.writeln("total Price:")
      document.write(Product_3.Price)
      document.write("<br>")
      document.write("<br>")
      document.write("<br>")
   }
   //Here is thing about stock
   if (Product_1.Instock == true) {
      document.write("You can order the product.")
      document.write("<br>")
      document.write("<br>")
   } else {
      document.write("It is't available.")
   }

   if (Product_2.Instock == true ) {
      document.write("You can order the product.")
      document.write("<br>")
      document.write("<br>")
   } else {
      document.write("It is't available.")
      document.write("<br>")   
      document.write("<br>")
   }

   if (Product_3.Instock == true) {
      document.write("You can order the product.")
      document.write("<br>")   
      document.write("<br>")
   } else {
   document.write("It is't available.")
   }
   //Here is thing about stock
   if (1000 > budget > 500 ) {
      document.write("Low budget")
      document.write("<br>")   
      document.write("<br>")
   }  else if ( 1000 > budget > 700) {
    document.write("Medium budget")
      document.write("<br>")   
      document.write("<br>")
   } else if (budget > 100000) {
      document.write("High budget")
      document.write("<br>")   
      document.write("<br>")
   }
   //Here is about the switch
   let Elec = 1
   
   switch(Elec) {
   case 1:
      document.write("Take care of warranty!")
      break
   case 2:
      document.write("Check size before buying!")
      break
   case 3:
      document.write("Consume before expiry!")
   break
   default:
      document.write("Unknown category")
   break
   }