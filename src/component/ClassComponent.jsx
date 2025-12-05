import { Component } from "react";

export default class User extends Component {
    skills = this.props.skills;
    render() {
        return <div>
            Hello {this.props.name}, and your age is {this.props.age}
            Your skills are {this.props.skills.join(" ==> ")}
            <button onClick={this.props.alertMessage}>Alert Message</button>
        </div>
    }
}