import { Text, View } from "react-native";
import "../index.css"
import { Redirect } from "expo-router";

export default function Index() {
  
  // setup store later and check there 
  const isLoggedIn = true

  console.log(isLoggedIn, 'checking loged in or not')

  if(!isLoggedIn){
    return <Redirect href={'/(auth)/Login'}/>
  }

  return <Redirect href={'/(tab)/Home'} />
}
