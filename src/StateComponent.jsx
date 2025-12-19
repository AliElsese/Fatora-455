import { useState } from "react";

export default function StateComponent() {
    const [userName, setUserName] = useState('ahmed'); // [variable, fun]

    const [counter, setCounter] = useState(20);

    const [darkMode, setDarkMode] = useState(false)

    const [userData, setUserData] = useState({
        name: 'ali', age: 29
    })

    let changeName = () => {
        let newUserName = prompt('enter your name');
        setUserName(newUserName)
    }

    let changeUserData = () => {
        let name = prompt('enter your new name');
        let copy = {
            ...userData, country: 'egypt'
        }
        setUserData({ ...userData, name: name });
    }

    return (
        <>
            <h1 className="text-indigo-900 bg-red-100 dark:bg-black dark:text-white"> Welcome {userName} </h1>
            <button className="btn btn-active" onClick={changeName}>change my name</button>

            <div className="flex items-center gap-3 mt-5">
                <button className="btn btn-success" onClick={() => { setCounter(counter + 1) }}>+</button>
                <h2>My counter: {counter}</h2>
                <button className="btn btn-error" onClick={() => {
                    if (counter > 0) {
                        setCounter(counter - 1)
                    } else {
                        alert('sorry can not do this')
                    }
                }}>-</button>
            </div>

            <div className="mt-5">
                <h1>
                    {
                        darkMode === true ? 'On' : 'Off'
                    }
                </h1>
                <button className="btn btn-neutral" onClick={() => { setDarkMode(!darkMode) }}>Change Mode</button>
            </div>

            <div className="mt-5">
                <h1>User Info</h1>
                <table className="table">
                    <tbody>
                        <tr>
                            <td>{userData.name}</td>
                            <td>{userData.age}</td>
                            <td><button onClick={changeUserData} className="btn btn-success">Change user data</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </>
    )
}