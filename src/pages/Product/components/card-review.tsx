import { FileTextOutlined } from '@ant-design/icons';
import { Card } from 'antd';

const CardReview = ({ fileUrl }: { fileUrl: string }) => {
  return (
    <a href={fileUrl} target="_blank" rel="noopener noreferrer">
      <Card
        hoverable
        style={{ width: 120, textAlign: 'center' }}
        cover={
          <div style={{ padding: 12, paddingBottom: 0, fontSize: 24 }}>
            <FileTextOutlined />
          </div>
        }
      >
        <Card.Meta title="File" description="Click to see" className="text-sm" />
      </Card>
    </a>
  );
};

export default CardReview;
