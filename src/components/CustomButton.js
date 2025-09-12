import { Button } from "react-bootstrap";

 export default function CustomButton({children, color, className}) {
   const classes= `btn-${color} rounded-3 border-0  ${className}`.trim();

    return (
     <Button 
         className={classes}>
         {children}
      </Button>)}


 

   