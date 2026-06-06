const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const fs = require("fs");

const packageDefinition =
    protoLoader.loadSync(
        "./proto/file.proto"
    );

const proto =
    grpc.loadPackageDefinition(
        packageDefinition
    ).file;

const client =
    new proto.FileService(
        "localhost:50051",
        grpc.credentials.createInsecure()
    );

const grpcStream =
    client.UploadFile(
        (err,response)=>{

            if(err){

                console.error(err);
                return;
            }

            console.log(response);
        }
    );

const readStream =
    fs.createReadStream(
        "./sample.pdf"
    );

readStream.on(
    "data",
    (chunk)=>{

        grpcStream.write({
            chunk
        });
    }
);

readStream.on(
    "end",
    ()=>{

        grpcStream.end();
    }
);