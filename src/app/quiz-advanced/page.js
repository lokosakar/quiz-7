"use client";

import { useState } from "react";
import { Button, Modal, Tabs, Collapse, message } from "antd";

const { Panel } = Collapse;

export default function QuizAdvancedPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpen = () => setModalOpen(true);

  const handleClose = () => {
    setModalOpen(false);
    message.success("Modal closed successfully!");
  };

  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 20 }}>Quiz 7 - Advanced Components</h1>

      {/* BUTTON */}
      <Button type="primary" onClick={handleOpen}>
        Show Info
      </Button>

      {/* MODAL */}
      <Modal
        title="Information Modal"
        open={modalOpen}
        onOk={handleClose}
        onCancel={handleClose}
      >
        <Tabs
          defaultActiveKey="1"
          items={[
            {
              key: "1",
              label: "Details",
              children: <p>This is the details section.</p>,
            },
            {
              key: "2",
              label: "More Info",
              children: <p>Here is more information.</p>,
            },
          ]}
        />
      </Modal>

      {/* COLLAPSE (below modal) */}
      <div style={{ marginTop: 30 }}>
        <Collapse accordion>
          <Panel header="Panel 1" key="1">
            <p>This is the content of Panel 1.</p>
          </Panel>
          <Panel header="Panel 2" key="2">
            <p>This is the content of Panel 2.</p>
          </Panel>
        </Collapse>
      </div>
    </div>
  );
}
