import React from 'react'
import { Card } from 'react-bootstrap';

const UserCard = ({ user }) => {
  return (
    <div>
      <Card border="primary" style={{ width: "18rem" }}>
        <Card.Header>{user.name}</Card.Header>
        <Card.Body>
          <Card.Title>{user.email}</Card.Title>
          <Card.Text>
            {user.phone}
          </Card.Text>
          <Card.Text>
            {user.website}
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}



export default UserCard