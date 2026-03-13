import React from 'react'
import Categorieswrapper from './categories/Categorieswrapper'

function Othersettingswrapper({permissions}) {
  return (
    <>
      <Categorieswrapper
        permissions={permissions}
      />
    </>)
}

export default Othersettingswrapper