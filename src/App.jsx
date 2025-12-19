import { useRef, useState } from "react"

export default function App() {
    // Add Modal State
    const [addModal, setAddModal] = useState(false);

    // Edit Modal Index State
    const [editPhoneIndex, setEditPhoneIndex] = useState();

    // Phones State
    const [phones, setPhones] = useState([
        { name: 'iphone x', price: 100, qty: 5 },
        { name: 'iphone 13', price: 200, qty: 8 },
        { name: 'iphone 14', price: 400, qty: 6 },
        { name: 'iphone 16', price: 800, qty: 5 }
    ]);

    // Refs For Inputs
    let phoneNameInput = useRef();
    let phonePriceInput = useRef();
    let phoneQtyInput = useRef();

    // Add Phone Fun
    let addNewPhone = () => {
        let newPhone = {
            name: phoneNameInput.current.value,
            price: phonePriceInput.current.value,
            qty: phoneQtyInput.current.value
        }
        // const copy = [...phones];
        // copy.push(newPhone);
        // setPhones(copy);
        setPhones([...phones, newPhone]);
        setAddModal(false);
    }

    // Remove Phoen Fun
    let removePhone = (selectedIndex) => {
        const copy = [...phones];
        copy.splice(selectedIndex, 1);
        setPhones(copy);
    }

    // Send Data To Edit Modal
    let sendPhoneToModal = (selectedIndex) => {
        phoneNameInput.current.value = phones[selectedIndex].name;
        phonePriceInput.current.value = phones[selectedIndex].price;
        phoneQtyInput.current.value = phones[selectedIndex].qty;
    }

    // Edit Phone Fun
    let editPhone = (selectedIndex) => {
        let editPhoneData = {
            name: phoneNameInput.current.value,
            price: phonePriceInput.current.value,
            qty: phoneQtyInput.current.value,
        }
        const copy = [...phones];
        copy.splice(selectedIndex, 1, editPhoneData);
        setPhones(copy);
    }

    return (
        <>
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <dialog id="my_modal_1" className="modal">
                <div className="modal-box">
                    <div onClick={(e) => { e.stopPropagation() }} className="flex flex-col gap-2 rounded shadow w-full bg-white p-5">
                        <h2 className="font-extrabold text-black">Add New Phone</h2>
                        <form method="dialog" className="flex flex-col gap-2">
                            <input ref={phoneNameInput} type="text" className="input w-full" placeholder="Enter phone name" />
                            <input ref={phonePriceInput} type="text" className="input w-full" placeholder="Enter phone price" />
                            <input ref={phoneQtyInput} type="text" className="input w-full" placeholder="Enter phone qty" />
                            <button onClick={() => { editPhone(editPhoneIndex) }} className="btn btn-primary w-full">Edit Phone</button>
                        </form>
                    </div>
                </div>
            </dialog>


            <div className="overflow-x-auto">
                {/* Open Add Modal */}
                <button className="btn btn-primary mb-5" onClick={() => {
                    setAddModal(true);
                }}>Add NewPhone</button>
                <table className="table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Render Phones */}
                        {
                            phones.map((phone, index) => {
                                return (
                                    <tr key={index}>
                                        <th>{index + 1}</th>
                                        <td>{phone.name}</td>
                                        <td>{phone.price}</td>
                                        <td>{phone.qty}</td>
                                        <td>{phone.qty * phone.price}</td>
                                        <td className="flex gap-2">
                                            <button className="btn btn-warning" onClick={() => {
                                                document.getElementById('my_modal_1').showModal();
                                                sendPhoneToModal(index);
                                                setEditPhoneIndex(index)
                                            }}>Edit</button>
                                            <button className="btn btn-error" onClick={() => {
                                                removePhone(index)
                                            }}>Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>

            {/* {
                addModal && (
                    <div onClick={() => {
                        setAddModal(false);
                    }} className="w-full h-screen flex items-center justify-center fixed top-0 left-0 bg-gray-100/50">
                        <div onClick={(e) => { e.stopPropagation() }} className="flex flex-col gap-2 rounded shadow w-100 bg-white p-5">
                            <h2 className="font-extrabold text-black">Add New Phone</h2>
                            <input ref={phoneNameInput} type="text" className="input w-full" placeholder="Enter phone name" />
                            <input ref={phonePriceInput} type="text" className="input w-full" placeholder="Enter phone price" />
                            <input ref={phoneQtyInput} type="text" className="input w-full" placeholder="Enter phone qty" />
                            <button className="btn btn-primary" onClick={addNewPhone}>Add Phone</button>
                        </div>
                    </div>
                )
            } */}

            {
                addModal ? (
                    <div onClick={() => {
                        setAddModal(false);
                    }} className="w-full h-screen flex items-center justify-center fixed top-0 left-0 bg-gray-100/50">
                        <div onClick={(e) => { e.stopPropagation() }} className="flex flex-col gap-2 rounded shadow w-100 bg-white p-5">
                            <h2 className="font-extrabold text-black">Add New Phone</h2>
                            <input ref={phoneNameInput} type="text" className="input w-full" placeholder="Enter phone name" />
                            <input ref={phonePriceInput} type="text" className="input w-full" placeholder="Enter phone price" />
                            <input ref={phoneQtyInput} type="text" className="input w-full" placeholder="Enter phone qty" />
                            <button className="btn btn-primary" onClick={addNewPhone}>Add Phone</button>
                        </div>
                    </div>
                ) : null
            }
        </>
    )
}