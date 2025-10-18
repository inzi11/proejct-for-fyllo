import TopLeastAvail from "../TopLeastAvail/TopLeastAvail"
import { data } from "../../result.js"
import "./About.css"


import React from 'react'

function About() {
  return (
      <div className="about">
          
          <div className="aboutitem">
              <TopLeastAvail
                  data={data}
                  title={"Top 5 Least Available Fertilizers"}
              />
          </div>
      
    </div>
  )
}

export default About
