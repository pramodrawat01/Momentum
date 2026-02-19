import { View, Text } from 'react-native'
import React from 'react'
import { useState } from 'react'

const Login = () => {

    const [form, setForm] = useState({
        userName : "",
        password : ""
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // store setup not done yet...
    // const dispatch = useDispatch()
    // const navigate = useNavigate()

  return (
    <View>
      <Text> screen</Text>
    </View>
  )
}

export default Login