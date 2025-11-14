'use client'
import dynamic from "next/dynamic"

const Off_src1=dynamic(()=>import("./wallet_handling/page"),{
  ssr:false
});

export default function Home(){


  return(
    <div>
      <Off_src1/>

    </div>
  )
}