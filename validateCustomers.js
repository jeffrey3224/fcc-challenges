const customers = [
  {
    id: 1,
    firstName: "  JOHN ",
    lastName: "smith",
    email: " JOHN.SMITH@GMAIL.COM ",
    phone: "(555) 123-4567",
    status: "ACTIVE"
  },
  {
    id: 2,
    firstName: "sarah",
    lastName: "JOHNSON ",
    email: "sarah.johnson@yahoo.com",
    phone: "555.987.6543",
    status: "active"
  },
  {
    id: 3,
    firstName: " MIKE",
    lastName: "williams",
    email: "MIKE.W@GMAIL.COM",
    phone: "5559871234",
    status: "INACTIVE"
  },
  {
    id: 4,
    firstName: "Emily ",
    lastName: "Davis",
    email: " emily.davis@gmail.com ",
    phone: null,
    status: "Active"
  },
  {
    id: 5,
    firstName: "  david",
    lastName: "BROWN",
    email: "david.brown@gmail.com",
    phone: "555-222-3333",
    status: "active"
  }
];

const normalizeCustomers = (customerList) => {
  const normalizedCustomerList = [];
  
    // check id is a valid number
    const checkID = (c) => {
      const id = typeof c.id === "string" && !isNaN(c.id) ? Number(c.id) : c.id;
      return id;
    }
   
    // format firstName
    const formatFirstName = (c) => {
       return c.firstName.trim().toLowerCase().replace(/^./, char => char.toUpperCase());
    }
   
    // format lastName
    const formatLastName = (c) => {
       return c.lastName.trim().toLowerCase().replace(/^./, char => char.toUpperCase());
    }
   
    // format email
    const formatEmail = (c) => {
      return c.email.trim().toLowerCase();
    }
    
    // formate phone
    const formatPhone = (c) => {
       const regex = /^(\+\d{1,2}\s)?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})$/;
    
      if (c.phone) {
        const phone = c.phone.trim();
        const formatted = phone.replace(regex, "$2-$3-$4");
        return formatted;
      }

      else {
        return "N/A";
      }
    }
    
    // format status 
    const formatStatus = (c) => {
      return c.status.trim().toLowerCase();
    }
    
  customerList.forEach((customer) => {
  
    const firstName = formatFirstName(customer);
    const lastName = formatLastName(customer);
    
    const normalizedCustomer = {
      id: checkID(customer),
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email: formatEmail(customer),
      phone: formatPhone(customer),
      status: formatStatus(customer)
    };
    
    normalizedCustomerList.push(normalizedCustomer);
  })
  
  return normalizedCustomerList;
}

normalizeCustomers(customers)
