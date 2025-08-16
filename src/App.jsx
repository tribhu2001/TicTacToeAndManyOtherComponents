import { useState } from "react"
import './App.css'
import TicTacToe from "./components/tic-tac-toe"
import RobotGame from "./components/RobotGame"
import ChipsInput from "./components/ChipsInput"
import AutoCompleteSearch from "./components/AutoCompleteSearch"
import Eventpropogation from "./components/eventpropogation"
import InfiniteScrollComponent from "./components/InfiniteScroll"
import UseMemoHook from "./components/UseMemoHook"
import JobBoard from "./components/JobBoard"

function App() {
  
  //return <TicTacToe/>
  //return <RobotGame/>
  return <ChipsInput/>
  // return <AutoCompleteSearch/>
  // return <InfiniteScrollComponent/>
  // return <UseMemoHook/>
  // return <JobBoard/>
}

export default App
