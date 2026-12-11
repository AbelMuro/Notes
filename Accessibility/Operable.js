/* 
                        OPERABLE
            
                   A user must be able to interact with the site. We use Semantic HTML to help interactivity and 
                   we use focus() to help assistive technologies to focus on the current content
*/








/* 
            We use semantic HTML for buttons that have an onClick event handler. If the button opens
            a menu, we can use aria tags to define the operability of opening a menu
*/

  <button onClick={handleClick} aria-expanded={open} aria-controls='products-menu'>                      //using the button tag is focusable, keyboard accessible, and helps screen readers
      Menu
  </button>

  {
    open && <ul id='products-menu'> </ul>
  }
















/* 
              When the user opens the modal, we automatically focus on the input inside the modal.
              If we dont do this, keyboard users will be trapped outside the modal. When the modal
              closes, we re-focus to the last element that the browser focused before opening the modal.
*/



{
     open && (
         <div className="modal">
            <input/>
            <button onClick='closeModal'> Close Modal </button>        
         </div>
     )
}

const closeModal = () => {                                       //un-focusing
   setOpen(false);
   lastFocasableElement.current?.focus();
}

useEffect(() => {                                                //focusing
   if(!open) return;

   modalInput.current?.focus();
}, [open]);



















/* 
       You can make announcements to the user using the aria-live attribute. Screen readers will use 
       the content of the element to read out loud
*/

<div aria-live="polite">
      {announcement}
</div>
