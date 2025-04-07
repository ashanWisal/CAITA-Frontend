import React, { useState } from 'react'

const MobileNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
   <>
   {isOpen && (
     <div>
    this is mobile navbar
    </div>
   )}
   </>
  )
}

export default MobileNavbar
