import React, { useEffect, useRef, useState } from 'react';

const PayPalButton = ({ total }) => {
    const paypalRef = useRef();
    const [isSdkReady, setIsSdkReady] = useState(false);

    // Carica dinamicamente lo script di PayPal solo una volta
    useEffect(() => {
        if (window.paypal) {
            // Il SDK di PayPal è già caricato
            setIsSdkReady(true);
        } else {
            const script = document.createElement("script");
            script.src = `https://www.paypal.com/sdk/js?client-id=ATxpDDqVci_AuvspPXvVFyDB5onmd26fjKPaWf7juXDRdDRcTkvmTeezM-heOQ4grSQ97sbRnDruTEUh&currency=USD`;
            script.onload = () => setIsSdkReady(true);
            script.onerror = () => {
                console.error('Failed to load the PayPal SDK. Please try again later.');
                alert('Failed to load the PayPal SDK. Please try again later.');
            };
            document.body.appendChild(script);

            return () => {
                document.body.removeChild(script); // Pulisci lo script quando il componente si smonta
            };
        }
    }, []);

    useEffect(() => {
        if (isSdkReady && paypalRef.current) {
            if (window.paypal) {
                const paypalButtons = window.paypal.Buttons({
                    createOrder: (data, actions) => {
                        return actions.order.create({
                            purchase_units: [{
                                amount: {
                                    value: total.toString(),
                                }
                            }]
                        }).catch(err => {
                            console.error('Order creation error:', err);
                        });
                    },
                    onApprove: (data, actions) => {
                        return actions.order.capture().then(details => {
                            console.log('Payment Successful:', details);
                            alert(`Thank you for your purchase, ${details.payer.name.given_name}!`);
                        }).catch(err => {
                            console.error('Order capture error:', err);
                        });
                    },
                    onError: (err) => {
                        console.error('Payment Error:', err);
                        alert('Payment failed. Please try again.');
                    }
                });
    
                paypalButtons.render(paypalRef.current);
    
                return () => {
                    if (paypalButtons) {
                        paypalButtons.close();
                    }
                };
            }
        }
    }, [isSdkReady]);

    return (
        <div ref={paypalRef}></div>
    );
};

export default PayPalButton;
