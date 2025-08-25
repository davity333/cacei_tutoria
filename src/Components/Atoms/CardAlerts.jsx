function CardAlert({img, title, value, className}) {
    return ( 
        <>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{title}</p>
              <p className={className}>{value}</p>
            </div>
            <img src={img} className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        </>
    );
}

export default CardAlert;

