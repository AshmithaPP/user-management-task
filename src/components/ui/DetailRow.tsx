interface DetailRowProps {
  label: string;
  value?: string | number;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value }) => {
  return (
    <div className="flex flex-col">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-base text-gray-900">{value || '-'}</span>
    </div>
  );
};

export default DetailRow;
