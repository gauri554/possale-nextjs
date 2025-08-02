'use client';

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import "./salespage.css"
import { FaBoxOpen, FaCalendarDay, FaCalculator, FaTachometerAlt } from "react-icons/fa";


type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

 

 
const products: Product[] = [
  { id: 1, name: 'ghh', price: 140, image: '/images/box.svg' },
  { id: 2, name: 'রড', price: 90, image: '/images/box.svg' },
  { id: 3, name: 'Pinter plus', price: 99220, image: '/images/box.svg' },
  { id: 4, name: 'demo', price: 12, image: '/images/box.svg' },
  { id: 5, name: 'SSSSSS', price: 147.5, image: '/images/box.svg' },
  { id: 6, name: 'Shirt', price: 118, image: '/images/box.svg' },
  { id: 7, name: 'Shirt', price: 116, image: '/images/box.svg' },
  { id: 8, name: 'Rr', price: 1000, image: '/images/box.svg' },
  { id: 9, name: 'Milk (semi skimmed)', price: 50, image: '/images/box.svg' },
  { id: 10, name: 'CCTV', price: 100, image: '/images/box.svg' },
  { id: 11, name: 'HDMI Cable', price: 130, image: '/images/box.svg' },
  { id: 12, name: 'Airpods Pro 2nd', price: 80000, image: '/images/box.svg' },
  { id: 13, name: 'Hp', price: 20000, image: '/images/box.svg' },
  { id: 14, name: '111', price: 12, image: '/images/box.svg' },
  { id: 15, name: 'Apple', price: 950, image: '/images/box.svg' },
  { id: 16, name: 'Kelsey Fuller', price: 300, image: '/images/box.svg' },
  { id: 17, name: 'napqa', price: 10, image: '/images/box.svg' },
  { id: 18, name: 'Coconut', price: 10, image: '/images/box.svg' },
  { id: 19, name: 'Sunglass', price: 80, image: '/images/box.svg' },
  { id: 20, name: 'Pest', price: 50, image: '/images/box.svg' },
  { id: 21, name: 'Brash', price: 40, image: '/images/box.svg' },
  { id: 22, name: 'LED Bulb 20W', price: 108, image: '/images/box.svg' },
  { id: 23, name: 'Bajri', price: 120, image: '/images/box.svg' },
  { id: 24, name: 'Test W1', price: 1500, image: '/images/box.svg' },
   { id: 25, name: '1.5M High Speed HDTV Super Efficient HDMI Cable - Black', price: 26000, image: '/images/box.svg' },
];

export default function SalesPage() {
  const [showModal, setShowModal] = useState(false);

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  return (
    <div className="d-flex flex-column flex-md-row">
      <div style={{ width: '100%', maxWidth: '80px', background: '#f8f9fa' }}></div>
      <div className="flex-grow-1">
        <div style={{ height: '80px', background: '#fff', borderBottom: '1px solid #ccc' }}></div>

        <div className="container-fluid mt-3">
          <div className="row">
            {/* Main Left Section */}
            <div className="col-12 col-md-7 mb-3">
              <div className="border rounded p-3 bg-white shadow-sm">
                <h5 className="mb-3 fw-bold">Quick Action</h5>




                <div className="row mb-2">
                  <div className="col-12 col-sm-6 mb-2 mb-sm-0">
                    <input
                      type="text"
                      className="form-control bg-light"
                      placeholder="S-02360"
                      defaultValue="S-02360"
                      readOnly
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input type="date" className="form-control" />
                  </div>
                </div>

                <div className="row align-items-center mb-3">
                  <div className="col-10">
                    <select className="form-select">
                      <option>Select Customer</option>
                      <option>Guest</option>
                      <option>নাইম (Wholesaler ₹489,833)</option>
                      <option>nitin (Retailer ₹492,126)</option>
                      <option>Baka (Retailer ₹45,606)</option>
                      <option>Bunty (Retailer ₹107,123.22)</option>
                      <option>s (Retailer ₹48,039)</option>
                      <option>hamid (Retailer ₹43,033.80)</option>
                      <option>javier vasquez (Dealer ₹384,157.50)</option>
                      <option>vvvv (Dealer ₹30,490.50)</option>
                      <option>aref (Retailer ₹3,447,708.76)</option>
                      <option>ABHIK NANDI(ADVOCATE) (Dealer ₹381,323.88)</option>
                      <option>adas (Dealer ₹41,029.40)</option>
                    </select>
                  </div>
                  <div className="col-2 text-end">
                    <Button variant="danger" onClick={handleShow}>+</Button>
                  </div>
                </div>

                {/* Customer Modal */}
                <Modal show={showModal} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <Modal.Title>Create Customer</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form>
                      <Row>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control type="text" placeholder="Enter Name" />
                          </Form.Group>
                        </Col>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone</Form.Label>
                            <Form.Control type="text" placeholder="Enter phone number" />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Party Type</Form.Label>
                            <Form.Select>
                              <option>Select one</option>
                              <option>Retailer</option>
                              <option>Dealer</option>
                              <option>Wholesaler</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" placeholder="Enter Email" />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control type="text" placeholder="Enter Address" />
                          </Form.Group>
                        </Col>
                        <Col>
                          <Form.Group className="mb-3">
                            <Form.Label>Due</Form.Label>
                            <Form.Control type="text" placeholder="Enter Due" />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Form.Group className="mb-3">
                        <Form.Label>Image</Form.Label>
                        <Form.Control type="file" />
                      </Form.Group>
                    </Form>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button variant="outline-danger" onClick={handleClose}>Reset</Button>
                    <Button variant="danger" onClick={handleClose}>Save</Button>
                  </Modal.Footer>
                </Modal>

                {/* Table */}
                <div className="table-responsive">
                  <table className="table table-bordered mb-5">
                    <thead className="table-light text-center">
                      <tr>
                        <th>Image</th>
                        <th>Items</th>
                        <th>Code</th>
                        <th>Unit</th>
                        <th>Sale Price</th>
                        <th>Qty</th>
                        <th>Sub Total</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* You can dynamically map products here */}
                    </tbody>
                  </table>
                </div>




 <div className="container-fluid mt-4">
      <Row>
        <Col md={6}>
          <div className="border p-3 rounded shadow-sm bg-white">
           
            <Form>
              <Form.Group as={Row} className="mb-0" controlId="receiveAmount">
                <Form.Label column sm={4}>Receive Amount</Form.Label>
                <Col sm={8}>
                  <Form.Control type="number" placeholder="0" />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-0" controlId="changeAmount">
                <Form.Label column sm={4}>Change Amount</Form.Label>
                <Col sm={8}>
                  <Form.Control type="number" placeholder="0" />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-0" controlId="dueAmount">
                <Form.Label column sm={4}>Due Amount</Form.Label>
                <Col sm={8}>
                  <Form.Control type="number" placeholder="0" />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-0" controlId="paymentType">
                <Form.Label column sm={4}>Payment Type</Form.Label>
                <Col sm={8}>
                  <Form.Select>
                    <option>PIX BRAZIL</option>
                    <option>Cash</option>
                    <option>Card</option>
                  </Form.Select>
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="mb-0" controlId="note">
                <Form.Label column sm={4}>Note</Form.Label>
                <Col sm={8}>
                  <Form.Control type="text" className='mb-2' placeholder="Type note..." />
                </Col>
              </Form.Group>

              <div className="mb-2 mt-1">
                <Button variant="warning" className="text-white px-4 w-100">Cancel</Button>
                
              </div>
            </Form>
          </div>
        </Col>

        <Col md={6}>
          <div className="border p-3 rounded shadow-sm bg-light">
        

            <Row className="mb-2">
              <Col>Sub Total</Col>
              <Col className="text-end">₹0</Col>
            </Row>

            <Row className="mb-2 align-items-center">
              <Col>Vat</Col>
              <Col className="text-end">
                <Form.Select size="sm" className="w-auto d-inline-block me-2">
                  <option>Select</option>
                  <option>5%</option>
                  <option>12%</option>
                </Form.Select>
                <span>0</span>
              </Col>
            </Row>

            <Row className="mb-2 align-items-center ">
              <Col>Discount</Col>
              <Col className="text-end">
                <Form.Select size="sm" className="w-auto d-inline-block me-2">
                  <option>Flat (₹)</option>
                  <option>%</option>
                </Form.Select>
                <Form.Control type="number" size="sm" defaultValue={0} className="d-inline-block w-25" />
              </Col>
            </Row>

            <Row className="mb-2">
              <Col>Shipping Charge</Col>
              <Col className="text-end">
                <Form.Control type="number" size="sm" defaultValue={0} className="d-inline-block w-25" />
              </Col>
            </Row>

            <Row className="mb-2">
              <Col>Total Amount</Col>
              <Col className="text-end">₹0</Col>
            </Row>

            <Row className="mb-2">
              <Col>Rounding (+/-)</Col>
              <Col className="text-end">₹0</Col>
            </Row>

            <Row className="fw-bold mb-2">
              <Col>Payable Amount</Col>
              <Col className="text-end ">₹0</Col>
            </Row>
              <div className="mb-2 mt-1">
                <Button variant="danger" className="text-white px-4 w-100">Save</Button>
                
              </div>
          </div>
        </Col>
      </Row>
    </div>
                {/* Billing Section */}
                {/* Your Row and Col form from original code goes here */}
              </div>
            </div>

            {/* Product Right Side */}
            <div className="col-12 col-md-5">
              <div className="d-flex flex-column flex-sm-row justify-content-between mb-2 gap-2">
                <input type="text" placeholder="Search product..." className="form-control" />
                <button className="btn" style={{ backgroundColor: '#FFA500', color: 'white' }}>Category</button>
                <button className="btn btn-primary">Brand</button>
              </div>

              <div style={{ maxHeight: '500px', overflowY: 'auto' }} className="row g-2">
                {products.map((product) => (
                  <div className="col-6 col-sm-6 col-md-4 " key={product.id}>
                    <div className="border rounded p-2 text-center h-100 d-flex flex-column justify-content-center align-items-center product-hover">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid mb-2 "
                        style={{ height: '100px', objectFit: 'contain' }}
                      />
                      <p className="mb-1 small">{product.name}</p>
                      <strong>₹{product.price.toLocaleString()}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      
      </div>
    </div>
  );
}
