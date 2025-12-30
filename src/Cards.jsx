import { Component } from "react";
import offerData from "./Data";
import KFCCards from "./components/KFCCards";
class Cards extends Component{
    render(){
        return<>
        <div>
            {offerData.map(data=>{
                return<KFCCards title={data.title} image={data.bannerImage}/>
                })}
        </div>
        </>
    }
}