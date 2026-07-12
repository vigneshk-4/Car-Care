import React, { useEffect, useState, useContext } from 'react';
import { Card, Typography, Button, Spin, Steps, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const { Title, Text } = Typography;

const mapContainerStyle = { width: '100%', height: '400px', borderRadius: '12px' };

const LiveTracking = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const { api, socket } = useContext(AuthContext);

    const [booking, setBooking] = useState(null);
    const [status, setStatus] = useState('Pending');
    const [mechanicLocation, setMechanicLocation] = useState({ lat: 12.9600, lng: 77.5900 });
    const [userLocation, setUserLocation] = useState({ lat: 12.9716, lng: 77.5946 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const { data } = await api.get(`/bookings/${bookingId}`);
                setBooking(data);
                setStatus(data.status);
                if (data.userLocation) setUserLocation({ lat: data.userLocation.lat, lng: data.userLocation.lng });
            } catch (error) {
                console.error("Fetch booking error:", error);
                message.error('Failed to load tracking details');
            }
            setLoading(false);
        };

        if (bookingId) fetchBooking();

        if (socket && bookingId) {
            // Join the specific booking room
            socket.emit('joinBooking', bookingId);

            // Listen for mechanic location updates
            socket.on('mechanicLocation', (loc) => {
                setMechanicLocation(loc);
            });

            // Listen for status updates
            socket.on('statusUpdate', (updatedBooking) => {
                setStatus(updatedBooking.status);
                setBooking(updatedBooking);

                if (updatedBooking.status === 'Completed') {
                    message.success('Service Completed! Please proceed to payment.');
                }
            });

            // Listen for mechanic acceptance specifically
            socket.on('bookingAccepted', ({ status, mechanic }) => {
                setStatus(status);
                message.info(`${mechanic.name} is on the way!`);
            });
        }

        return () => {
            if (socket) {
                socket.off('mechanicLocation');
                socket.off('statusUpdate');
                socket.off('bookingAccepted');
            }
        };
    }, [bookingId, api, socket]);

    const getStepCurrent = () => {
        switch (status) {
            case 'Pending': return 0;
            case 'Mechanic Assigned': return 0;
            case 'On the Way': return 1;
            case 'Reached Location': return 2;
            case 'Service in Progress': return 3;
            case 'Completed': return 4;
            default: return 0;
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><Spin size="large" /></div>;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <Title level={3} style={{ color: '#fff', margin: 0 }}>Service Tracking</Title>
                    <Text style={{ color: '#3b82f6' }}>Order ID: {bookingId.slice(-6)}</Text>
                </div>

                <Card className="glass-panel" style={{ background: 'rgba(30,41,59,0.3)', borderColor: 'rgba(255,255,255,0.05)', padding: 0, overflow: 'hidden' }}>
                    <div style={{ position: 'relative' }}>
                        {import.meta.env.VITE_GOOGLE_MAPS_API_KEY ? (
                            <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                                <GoogleMap
                                    mapContainerStyle={mapContainerStyle}
                                    center={userLocation}
                                    zoom={13}
                                    options={{ disableDefaultUI: true, styles: [{ "elementType": "geometry", "stylers": [{ "color": "#1e293b" }] }, { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] }] }}
                                >
                                    <Marker position={userLocation} icon={{ url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png' }} />
                                    {status !== 'Pending' && <Marker position={mechanicLocation} />}
                                </GoogleMap>
                            </LoadScript>
                        ) : (
                            <div style={{ ...mapContainerStyle, backgroundColor: '#0f172a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(255,255,255,0.1)' }}>
                                <div style={{ fontSize: '40px', marginBottom: '16px' }}>🗺️</div>
                                <Text style={{ color: '#94a3b8', fontSize: '16px' }}>Google Maps requires an API Key</Text>
                                <Text style={{ color: '#64748b', fontSize: '13px', marginTop: '8px' }}>Add VITE_GOOGLE_MAPS_API_KEY to your frontend/.env</Text>
                            </div>
                        )}

                        <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(15,23,42,0.8)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Text style={{ color: '#fff', fontSize: '12px' }}>● {status}</Text>
                        </div>
                    </div>

                    <div style={{ padding: '32px' }}>
                        <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', alignItems: 'center' }}>
                            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ fontSize: '32px' }}>👨‍🔧</div>
                            </div>
                            <div>
                                <Title level={4} style={{ color: '#fff', margin: 0 }}>{booking?.mechanicId?.name || 'Finding your mechanic...'}</Title>
                                <Text style={{ color: '#94a3b8' }}>
                                    {booking?.mechanicId?.phone ? `Contact: ${booking.mechanicId.phone}` : 'Verification in progress'}
                                </Text>
                            </div>
                        </div>

                        <Steps
                            current={getStepCurrent()}
                            direction="vertical"
                            style={{ marginBottom: '32px' }}
                            items={[
                                { title: <span style={{ color: '#e2e8f0' }}>Pending Confirmation</span> },
                                { title: <span style={{ color: '#e2e8f0' }}>Mechanic Assigned & En Route</span>, description: <span style={{ color: '#94a3b8' }}>Your mechanic has accepted and is moving.</span> },
                                { title: <span style={{ color: '#e2e8f0' }}>Arrived at Location</span> },
                                { title: <span style={{ color: '#e2e8f0' }}>Service in Progress</span> },
                                { title: <span style={{ color: '#e2e8f0' }}>Completed</span> }
                            ]}
                        />

                        {status === 'Completed' ? (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ marginTop: '40px' }}>
                                <Button
                                    type="primary"
                                    size="large"
                                    block
                                    onClick={() => navigate(`/user/checkout/${bookingId}`)}
                                    style={{ height: '60px', fontSize: '19px', fontWeight: 'bold', background: '#10b981', border: 'none', borderRadius: '12px', boxShadow: '0 4px 15px rgba(16,185,129,0.3)' }}
                                >
                                    Review & Pay ₹{booking?.totalPrice || 0}
                                </Button>
                            </motion.div>
                        ) : (
                            <Button block ghost style={{ height: '48px', color: '#94a3b8', borderColor: 'rgba(255,255,255,0.1)' }}>
                                Need help? Contact Support
                            </Button>
                        )}
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default LiveTracking;
