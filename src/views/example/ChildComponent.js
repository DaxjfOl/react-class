import React from "react";
import "./Demo.css";

class ChildComponent extends React.Component {
    state = {
        showJobs: false
    }
    handleShowHide = () => {
        this.setState(
            {
                showJobs: !this.state.showJobs
            }
        )
    }

    handleOnClickDelete = (job) => {
        console.log(">>> handleOnClickDelete: ", job);
        this.props.deleteAJob(job);
    }
    render() {
        let { name, age, arrJobs } = this.props;// khi dat ten bien bang ten key
        let { showJobs } = this.state;
        let check = showJobs === true ? "showJobs = true" : "showJobs = false";
        return (
            <>
                {showJobs === false ?
                    <div><button className="btn-show" onClick={() => this.handleShowHide()}>Show</button></div>

                    :
                    <>
                        <div className="list-jobs">Jobs:
                            {arrJobs.map((job, index) => {
                                return (
                                    <div key={job.id}>
                                        {job.title} - {job.salary} <></> <span onClick={() => this.handleOnClickDelete(job)}>x</span>
                                    </div>
                                )
                            })}
                        </div>
                        <div><button onClick={() => this.handleShowHide()}>Hide</button></div>
                    </>
                }
            </ >
        )
    }
}

// const ChildComponent = (props) => {

//     let { arrJobs } = props;// khi dat ten bien bang ten key
//     return (
//         <>
//             <div className="list-jobs">Jobs:</div>
//             {arrJobs.map((job, index) => {
//                 if (job.salary >= 500) {
//                     return (
//                         <div key={job.id}>
//                             {job.title} - {job.salary}
//                         </div>
//                     )
//                 }
//             })}
//         </ >
//     )
// }

export default ChildComponent