import React from "react";
import ChildComponent from "./ChildComponent";
import AddComponent from "./AddComponent";
class MyComponents extends React.Component {

    state = {
        arrJobs: [
            { id: "job1", title: "Developer", salary: "500" },
            { id: "job2", title: "Tester", salary: "400" },
            { id: "job3", title: "Project Manager", salary: "1000" }
        ]
    }
    addNewJob = (job) => {
        //currentJobs = this.state.arrJobs;
        this.setState({
            arrJobs: [...this.state.arrJobs, job]
        })
    }

    deleteAJob = (job) => {
        let currentJobs = this.state.arrJobs;
        currentJobs = currentJobs.filter(item => item.id !== job.id);
        this.setState({
            arrJobs: currentJobs
        })
    }

    componentDidMount() {
        console.log(">>> run component did mount")
    }
    componentDidUpdate(prevProps, prevState) {
        console.log(">>> run component did update: ", "prev state: ", prevState, "current state: ", this.state)
    }


    render() {

        const name = "Hoang";
        return (
            <>
                <AddComponent
                    addNewJob={this.addNewJob} />

                <ChildComponent
                    arrJobs={this.state.arrJobs}
                    deleteAJob={this.deleteAJob} />
            </>
        )
    }
}


export default MyComponents