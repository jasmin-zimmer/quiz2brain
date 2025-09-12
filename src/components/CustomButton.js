import { Button } from "react-bootstrap";

 export default function CustomButton({children, color, className}) {
   const classes= `btn rounded-3 border-0 ${color} ${className}`.trim();

    return (
     <Button 
         className={classes}>
         {children}
      </Button>)}


 

   