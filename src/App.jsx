
import './App.css'
import Bottles from './components/Bottles/Bottles';
// import { add, diff, div, mult } from './utils/math/math'
import { Suspense } from 'react';


const bottlesPromise = fetch('./bottle.json').then(res=>res.json());

function App() {

  // const sum = add(2, 4);
  // const difference = diff(2, 4);
  // const goonfol = mult(2,3);
  // const bhag = div(6,2)
  // console.log(sum, bhag, goonfol, difference)
  return (
    <>
      <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback="Bottles Data are loading...">
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
