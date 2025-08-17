import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

export default function SearchBar({ getRecipes }) {
  const [search, setSearch] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    getRecipes(search);
  };

  return (
    <Form onSubmit={handleSubmit} className="d-flex mb-4">
      <Form.Control
        type="text"
        placeholder="Search for recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Button type="submit" className="ms-2">Search</Button>
    </Form>
  );
}
