import React from 'react'
import { useParams } from 'react-router-dom'

function ContactDetails() {

  const param = useParams()
  return (
    <div>
      <h1>{param.contactId} ContactDetails</h1>
    </div>
  )
}

export default ContactDetails