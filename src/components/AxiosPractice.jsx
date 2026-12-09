import axios from 'axios';
import { useState } from 'react';

export default function AxiosPractice() {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    // const [name, setName] = useState('');
    // const [email, setEmail] = useState('');
    // const [phnumber, setPhnumber] = useState('');
    // const [website, setWebsite] = useState('');
    const [success, setSuccess] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phnumber: '',
        website: ''
    });

    const [createdUser, setCreatedUser] = useState(null);

    const getUser = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await axios.get(
                'https://jsonplaceholder.typicode.com/users/1'
            );

            setUser(response.data);
            console.log(response.data);

        } catch (error) {
            console.log('Error:', error);
            setError('An error occurred while fetching user data.');
        } finally {
            setLoading(false);
        }

    };

    const createUser = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await axios.post(
                'https://jsonplaceholder.typicode.com/users',
                {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phnumber,
                    website: formData.website
                }
            );

            setCreatedUser(response.data);
            console.log(response.data);

        } catch (error) {
            console.log('Error:', error);
            setError('An error occurred while creating user.');
        } finally {
            setLoading(false);
        }
    };

    const updateUser = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await axios.put(
                'https://jsonplaceholder.typicode.com/users/11',
                {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phnumber,
                    website: formData.website
                }
            );

            setUser(response.data);
            console.log(response.data);
        } catch (error) {
            console.log('Error:', error);
            setError('An error occurred while updating user data.');
        } finally {
            setLoading(false);
        }
    };

    const updateUserPatch = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await axios.patch(
                'https://jsonplaceholder.typicode.com/users/11',
                {
                    phone: formData.phnumber
                }
            );

            setUser(response.data);
            console.log(`updated user:`, response.data)
        }
        catch (error) {
            console.log(error);
            setError(`an Error occured while patching`);
        } finally {
            setLoading(false);
        }
    };


    const handleDeleteUser = async () => {
        setLoading(true)
        setError('')
        setSuccess('')

        try {
            const response = await axios.delete(
                'https://jsonplaceholder.typicode.com/users/1',
            );
            setUser(null)
            setCreatedUser(null)
            setSuccess('successfully deleted user')
            // setSuccess('')
        }
        catch (error) {
            console.log(error);
            setError(`error while deleteing the user`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="axios-container">
            <h2>Axios Practice</h2>

            <button onClick={getUser}>
                Get User
            </button>

            {loading && <p>Loading user data...</p>}

            {!user && (
                <p>No user data available. Click the button to fetch user data.</p>
            )}
            {user && (
                <button onClick={() => setShowModal(true)}>
                    View Details
                </button>
            )}
            {showModal && user && (
                <div className="modal-overlay">
                    <div className="modal-content">

                        <button
                            className="modal-close"
                            onClick={() => setShowModal(false)}
                        >
                            &times;
                        </button>

                        <h2>User Details</h2>

                        <p><strong>ID:</strong> {user.id}</p>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Website:</strong> {user.website}</p>

                        <h3>Address</h3>
                        <p>{user.address.street}, {user.address.suite}</p>
                        <p>{user.address.city} - {user.address.zipcode}</p>

                        <h3>Company</h3>
                        <p>{user.company.name}</p>
                        <p>{user.company.catchPhrase}</p>

                        <button onClick={() => setShowModal(false)}>
                            Close
                        </button>

                    </div>
                </div>
            )}

            <div className="create-user">

                <h2>Create User</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />

                <input
                    type='text'
                    placeholder="Enter Phone Number"
                    value={formData.phnumber}
                    onChange={(e) => setFormData({ ...formData, phnumber: e.target.value })}
                />

                <input
                    type="text"
                    placeholder="Enter website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />

                <button className='btn-create'
                    onClick={createUser}>
                    Create User
                </button>

                <button className='btn-update' onClick={updateUser} disabled={loading}>
                    Update User (PUT)
                </button>

                <button className='btn-patch' onClick={updateUserPatch} disabled={loading}>
                    Update Phone (PATCH)
                </button>

                {loading && <p>Creating user...</p>}

                {!createdUser && (
                    <p>No user created yet. Click the button to create a new user.</p>
                )}
                {createdUser && (
                    <div className="axios-user-card">
                        <h3>Created User Details</h3>
                        <p><strong>Name:</strong> {createdUser.name}</p>
                        <p><strong>Email:</strong> {createdUser.email}</p>
                        <p><strong>Ph Number:</strong> {createdUser.phone} </p>
                        <p><strong>Website: </strong> {createdUser.website} </p>
                        <p><strong>ID:</strong> {createdUser.id}</p>
                        <button onClick={() => handleDeleteUser(createdUser.id)} disabled={loading} >DELETE</button>
                    </div>
                )}

            </div>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {success && (
                <p className="success-message">{success}</p>
            )}

        </div>
    );
}